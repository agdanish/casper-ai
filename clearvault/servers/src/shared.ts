/**
 * ClearVault — shared x402 resource-server scaffolding.
 *
 * This is a thin, reusable wrapper around the official Casper x402 stack
 * (`@x402/express` + `@make-software/casper-x402`). It is factored directly
 * from the reference seller in `make-software/casper-x402`
 * (js/examples/server/index.ts) so that every ClearVault data server behaves
 * identically to the audited reference: an unpaid request to a protected route
 * returns HTTP 402 with payment requirements; a request carrying a valid
 * `exact` Casper payment is settled by the facilitator and returns 200.
 *
 * Each settlement is a real on-chain CEP-18 `transfer_with_authorization`,
 * which is exactly the x402 transaction volume the buildathon rewards.
 */
import cors from "cors";
import { config } from "dotenv";
import express, { type Express, type Request, type Response } from "express";
import { paymentMiddleware, x402ResourceServer } from "@x402/express";
import { ExactCasperScheme } from "@make-software/casper-x402/exact/server";
import { FacilitatorConfig, HTTPFacilitatorClient } from "@x402/core/server";
import { AssetAmount, Network } from "@x402/core/types";

config();

export interface X402Env {
  port: number;
  payeeAddress: string;
  facilitatorURL: string;
  facilitatorAPIKey: string;
  chainID: Network;
  assetPackage: string;
  assetName: string;
}

/** Parse and validate the environment for an x402 resource server. */
export function parseEnv(portEnvName: string, defaultPort: number): X402Env {
  const required = (key: string): string => {
    const v = process.env[key];
    if (!v) {
      console.error(`❌ ${key} environment variable is required`);
      process.exit(1);
    }
    return v;
  };

  return {
    port: parseInt(process.env[portEnvName] || String(defaultPort), 10),
    payeeAddress: required("PAYEE_ADDRESS"),
    facilitatorURL: required("FACILITATOR_URL"),
    facilitatorAPIKey: process.env.FACILITATOR_API_KEY || "",
    chainID: required("CAIP2_CHAIN_ID") as Network,
    // ASSET_PACKAGE may include the "hash-" prefix; strip it to match the Go/JS reference servers.
    assetPackage: required("ASSET_PACKAGE").replace(/^hash-/, ""),
    assetName: required("ASSET_NAME"),
  };
}

export interface PaidRoute {
  method: "GET" | "POST";
  path: string; // e.g. "/price"
  price: string; // e.g. "$0.001"
  description: string;
  handler: (req: Request, res: Response) => void;
}

/**
 * Build an Express app whose `routes` are gated behind the Casper x402
 * `exact` scheme, settled by the configured facilitator. Mirrors the reference
 * seller's middleware wiring exactly (CORS, facilitator client, asset scheme).
 */
export function createX402Server(env: X402Env, routes: PaidRoute[]): Express {
  // ---- Facilitator client (optional API-key auth for the hosted facilitator) ----
  const facilitatorConfig: FacilitatorConfig = { url: env.facilitatorURL };
  if (env.facilitatorAPIKey) {
    const auth = { Authorization: env.facilitatorAPIKey };
    facilitatorConfig.createAuthHeaders = async () => ({
      verify: auth,
      settle: auth,
      supported: auth,
      bazaar: auth,
    });
  }
  const facilitatorClient = new HTTPFacilitatorClient(facilitatorConfig);

  // ---- Casper "exact" scheme bound to our settlement asset (CEP-18, 9 decimals) ----
  const assetAmount: AssetAmount = {
    asset: env.assetPackage,
    amount: "7500000000",
    extra: { name: env.assetName, symbol: "WCSPR", version: "1", decimals: "9" },
  };
  const casperScheme = new ExactCasperScheme()
    .registerAsset(env.chainID, env.assetPackage, 9)
    .registerMoneyParser(() => Promise.resolve(assetAmount));

  const app = express();

  // CORS identical to the reference server so the React dashboard (any origin)
  // can read the PAYMENT-REQUIRED / PAYMENT-RESPONSE headers.
  app.use(
    cors({
      origin: "*",
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Accept", "Authorization", "Content-Type", "Origin", "Payment-Signature"],
      exposedHeaders: ["PAYMENT-REQUIRED", "PAYMENT-RESPONSE"],
      maxAge: 24 * 60 * 60,
    }),
  );

  // Build the paymentMiddleware route map: "GET /price" -> { accepts: [...] }.
  const routeMap: Record<string, unknown> = {};
  for (const r of routes) {
    routeMap[`${r.method} ${r.path}`] = {
      accepts: [
        {
          scheme: "exact",
          price: r.price,
          network: env.chainID,
          payTo: env.payeeAddress,
        },
      ],
      description: r.description,
      mimeType: "application/json",
    };
  }

  app.use(
    paymentMiddleware(
      routeMap as never,
      new x402ResourceServer(facilitatorClient).register(env.chainID, casperScheme),
    ),
  );

  // Register the actual route handlers (run only after payment is settled).
  for (const r of routes) {
    if (r.method === "POST") app.post(r.path, r.handler);
    else app.get(r.path, r.handler);
  }

  // Unprotected liveness probe.
  app.get("/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", service: "clearvault-x402", network: env.chainID });
  });

  return app;
}

/** Start a server and log the x402 surface for the demo. */
export function listen(app: Express, env: X402Env, name: string, paidPath: string): void {
  app.listen(env.port, () => {
    console.log(`\n🔐 ClearVault ${name} (x402-gated) listening at http://localhost:${env.port}`);
    console.log(`   Paid route:   GET ${paidPath}  →  $0.001 per call (Casper ${env.chainID})`);
    console.log(`   Facilitator:  ${env.facilitatorURL}`);
    console.log(`   Settlement:   CEP-18 transfer_with_authorization → real on-chain tx\n`);
  });
}
