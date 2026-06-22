/**
 * ClearVault agent entrypoint.
 *
 * Demo mode (default): runs the full observe→pay→decide→act loop, performing
 * real x402 payments to the data servers (when a facilitator is reachable) and
 * logging the on-chain writes. Live mode is enabled by wiring `CasperActuator`
 * once contracts are deployed (see ACCOUNT-SETUP.md).
 */
import { config } from "dotenv";
import { runClearVaultAgent, type OrchestratorConfig } from "./orchestrator.js";
import { LogActuator, DemoSnapshotSource } from "./actuators.js";
import type { AgentEvent } from "./types.js";

config();

function env(key: string, fallback?: string): string {
  const v = process.env[key] ?? fallback;
  if (v === undefined) {
    console.error(`❌ ${key} environment variable is required`);
    process.exit(1);
  }
  return v;
}

const cfg: OrchestratorConfig = {
  priceOracleUrl: env("PRICE_ORACLE_URL", "http://localhost:4031/price"),
  sanctionsUrl: env("SANCTIONS_URL", "http://localhost:4032/screen"),
  keyPath: env("CLIENT_PRIVATE_KEY_PATH", "./client.pem"),
  keyAlgo: env("CLIENT_KEY_ALGO", "ed25519"),
  pollMs: parseInt(env("POLL_MS", "60000"), 10),
  rebalanceThresholdPct: parseFloat(env("REBALANCE_THRESHOLD_PCT", "0.2")),
  dataFeeAmount: env("DATA_FEE_AMOUNT", "1000"),
  payeeAddress: env("PAYEE_ADDRESS"),
  onEvent: logEvent,
};

function logEvent(e: AgentEvent): void {
  switch (e.kind) {
    case "price":
      console.log(
        `📈 DataAgent  price ${e.data.asset}=$${e.data.price} (${e.data.source})` +
          (e.settlement?.transaction ? `  💸 x402 tx ${e.settlement.transaction.slice(0, 12)}…` : ""),
      );
      break;
    case "screen":
      console.log(
        `🛡️  ComplianceAgent screen ${e.account.slice(0, 10)}… → ${e.data.decision} (risk ${e.data.riskScore})` +
          (e.settlement?.transaction ? `  💸 x402 tx ${e.settlement.transaction.slice(0, 12)}…` : ""),
      );
      break;
    case "identity":
      console.log(`   ↳ ${e.action} ${e.account.slice(0, 10)}…${e.risk !== undefined ? ` risk=${e.risk}` : ""}`);
      break;
    case "data-payment":
      console.log(`   ↳ data spend ${e.amount} → ${e.payee.slice(0, 10)}… (SpendPolicy-gated)`);
      break;
    case "info":
      console.log(`ℹ️  ${e.message}`);
      break;
    case "error":
      console.error(`⚠️  ${e.message}`);
      break;
  }
}

const demoAccounts = (process.env.DEMO_ACCOUNTS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

console.log("🤖 ClearVault agent starting — DataAgent + ComplianceAgent\n");

const handle = await runClearVaultAgent(cfg, new LogActuator(), new DemoSnapshotSource(demoAccounts));

setInterval(() => {
  console.log(`\n💰 x402 settlements this session: ${handle.settlements()}\n`);
}, 30_000);

process.on("SIGINT", () => {
  handle.stop();
  console.log(`\n👋 stopped. total x402 settlements: ${handle.settlements()}`);
  process.exit(0);
});
