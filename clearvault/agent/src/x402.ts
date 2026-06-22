/**
 * x402 paying client — ported from the verified `casper-x402` client example
 * (js/examples/client/index.ts). Wraps `fetch` so any request that returns
 * HTTP 402 is paid automatically with an `exact` Casper payment and retried.
 * Returns both the JSON body and the on-chain settlement receipt.
 */
import {
  x402Client,
  x402HTTPClient,
  wrapFetchWithPayment,
  type PaymentRequirements,
} from "@x402/fetch";
import { createClientCasperSigner } from "@make-software/casper-x402";
import { ExactCasperScheme } from "@make-software/casper-x402/exact/client";
import casperSdk from "casper-js-sdk";
import type { Settlement } from "./types.js";

const { KeyAlgorithm } = casperSdk;

export interface PaidResult<T> {
  data: T;
  settlement?: Settlement;
}

export interface PayingFetch {
  getPaid<T>(url: string): Promise<PaidResult<T>>;
}

/** Build a paying-fetch bound to a Casper signing key. */
export async function createPayingFetch(keyPath: string, keyAlgo: string): Promise<PayingFetch> {
  const algorithm = keyAlgo === "secp256k1" ? KeyAlgorithm.SECP256K1 : KeyAlgorithm.ED25519;
  const signer = await createClientCasperSigner(keyPath, algorithm);

  // Prefer Casper networks (the only ones we register).
  const selector = (_v: number, options: PaymentRequirements[]): PaymentRequirements =>
    options.find((o) => o.network.startsWith("casper:")) ?? options[0];

  const client = new x402Client(selector).register("casper:*", new ExactCasperScheme(signer));
  const fetchWithPayment = wrapFetchWithPayment(fetch, client);
  const httpClient = new x402HTTPClient(client);

  return {
    async getPaid<T>(url: string): Promise<PaidResult<T>> {
      const res = await fetchWithPayment(url, { method: "GET" });
      const data = (await res.json()) as T;
      const settlement =
        httpClient.getPaymentSettleResponse((name) => res.headers.get(name)) ?? undefined;
      return { data, settlement: settlement as Settlement | undefined };
    },
  };
}
