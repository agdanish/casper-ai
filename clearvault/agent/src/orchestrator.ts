/**
 * The ClearVault autonomous loop — two cooperating agent roles:
 *
 *   • ComplianceAgent — screens pending depositors by paying the x402
 *     SanctionsScreen server, then writes the verdict on-chain (register/revoke
 *     in the IdentityRegistry).
 *   • DataAgent — reads the mark price by paying the x402 PriceOracle, decides
 *     whether a rebalance is warranted, and authorizes the data spend through
 *     the vault's on-chain SpendPolicy gate.
 *
 * Every external read is a paid x402 call → a real on-chain settlement, so the
 * loop continuously generates the x402 transaction volume the buildathon rewards
 * while staying inside contract-enforced spending limits.
 */
import { createPayingFetch } from "./x402.js";
import type {
  Actuator,
  AgentEvent,
  PriceResult,
  ScreenResult,
  Settlement,
  VaultSnapshot,
} from "./types.js";

export interface OrchestratorConfig {
  priceOracleUrl: string;
  sanctionsUrl: string;
  keyPath: string;
  keyAlgo: string;
  pollMs: number;
  rebalanceThresholdPct: number;
  dataFeeAmount: string; // CSPR base units authorized per data cycle
  payeeAddress: string;
  onEvent: (e: AgentEvent) => void;
}

export interface SnapshotSource {
  get(): Promise<VaultSnapshot>;
}

export interface AgentHandle {
  stop: () => void;
  settlements: () => number;
}

export async function runClearVaultAgent(
  cfg: OrchestratorConfig,
  actuator: Actuator,
  snapshots: SnapshotSource,
): Promise<AgentHandle> {
  const pay = await createPayingFetch(cfg.keyPath, cfg.keyAlgo);
  let settlements = 0;
  let lastPrice: number | undefined;
  let running = true;

  const countSettlement = (s?: Settlement): void => {
    if (s?.transaction) settlements++;
  };

  const tick = async (): Promise<void> => {
    try {
      // --- ComplianceAgent: screen pending depositors via x402 ---
      const snap = await snapshots.get();
      for (const account of snap.pendingScreenings) {
        const screen = await pay.getPaid<ScreenResult>(
          `${cfg.sanctionsUrl}?address=${encodeURIComponent(account)}`,
        );
        countSettlement(screen.settlement);
        cfg.onEvent({ kind: "screen", account, data: screen.data, settlement: screen.settlement });

        if (screen.data.decision === "allow") {
          await actuator.registerIdentity(account, screen.data.riskScore);
          cfg.onEvent({ kind: "identity", account, action: "register", risk: screen.data.riskScore });
        } else {
          await actuator.revokeIdentity(account);
          cfg.onEvent({ kind: "identity", account, action: "revoke" });
        }
      }

      // --- DataAgent: price read via x402 + rebalance decision ---
      const price = await pay.getPaid<PriceResult>(
        `${cfg.priceOracleUrl}?asset=SCSPR`,
      );
      countSettlement(price.settlement);
      cfg.onEvent({ kind: "price", data: price.data, settlement: price.settlement });

      const moved =
        lastPrice === undefined
          ? true
          : Math.abs((price.data.price - lastPrice) / lastPrice) * 100 >= cfg.rebalanceThresholdPct;
      lastPrice = price.data.price;

      if (moved) {
        // Authorize the data spend through the vault's SpendPolicy (reverts if over policy).
        const s = await actuator.payData(cfg.payeeAddress, cfg.dataFeeAmount);
        countSettlement(s);
        cfg.onEvent({
          kind: "data-payment",
          payee: cfg.payeeAddress,
          amount: cfg.dataFeeAmount,
          settlement: s,
        });
      }
    } catch (e) {
      cfg.onEvent({ kind: "error", message: e instanceof Error ? e.message : String(e) });
    }
  };

  void (async () => {
    while (running) {
      await tick();
      await new Promise((r) => setTimeout(r, cfg.pollMs));
    }
  })();

  return { stop: () => (running = false), settlements: () => settlements };
}
