/**
 * Stress harness — fires N price + N screening x402 calls to generate a dense
 * burst of on-chain settlements for the demo (the "100+ settlements judges can
 * inspect on cspr.live" proof). Requires the data servers + a reachable
 * facilitator + a funded settlement token.
 *
 *   STRESS_N=50 npm run stress
 */
import { config } from "dotenv";
import { createPayingFetch } from "./x402.js";

config();

const N = parseInt(process.env.STRESS_N || "50", 10);
const priceUrl = process.env.PRICE_ORACLE_URL || "http://localhost:4031/price";
const sanctionsUrl = process.env.SANCTIONS_URL || "http://localhost:4032/screen";
const keyPath = process.env.CLIENT_PRIVATE_KEY_PATH || "./client.pem";
const keyAlgo = process.env.CLIENT_KEY_ALGO || "ed25519";

const assets = ["SCSPR", "CSPR", "OUSG", "WUSDC"];

const pay = await createPayingFetch(keyPath, keyAlgo);
let calls = 0;
let settlements = 0;

for (let i = 0; i < N; i++) {
  const asset = assets[i % assets.length];
  const price = await pay.getPaid<{ price: number }>(`${priceUrl}?asset=${asset}`);
  calls++;
  if (price.settlement?.transaction) settlements++;

  const addr = "00" + i.toString(16).padStart(64, "0").slice(0, 64);
  const screen = await pay.getPaid<{ decision: string }>(`${sanctionsUrl}?address=${addr}`);
  calls++;
  if (screen.settlement?.transaction) settlements++;

  console.log(`[${i + 1}/${N}] ${asset} price + screen — calls=${calls} settlements=${settlements}`);
}

console.log(`\n✅ stress complete: ${calls} x402 calls, ${settlements} on-chain settlements`);
