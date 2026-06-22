/** Shared types for the ClearVault agent. */

export interface PriceResult {
  asset: string;
  price: number;
  currency: string;
  source: string;
  timestamp: string;
  paidVia: string;
}

export interface ScreenResult {
  address: string;
  sanctioned: boolean;
  riskScore: number;
  riskBand: string;
  decision: "allow" | "deny";
  ruleset: string;
  timestamp: string;
  paidVia: string;
}

/** A snapshot of the vault state the agent observes each tick. */
export interface VaultSnapshot {
  totalAssets: string; // CSPR base units
  totalShares: string;
  /** Accounts awaiting a compliance decision (e.g. new depositors). */
  pendingScreenings: string[];
}

/** An x402 settlement receipt extracted from response headers. */
export interface Settlement {
  transaction?: string;
  network?: string;
  payer?: string;
}

/** Events emitted by the agent loop (consumed by logs and the dashboard counter). */
export type AgentEvent =
  | { kind: "price"; data: PriceResult; settlement?: Settlement }
  | { kind: "screen"; account: string; data: ScreenResult; settlement?: Settlement }
  | { kind: "identity"; account: string; action: "register" | "revoke"; risk?: number }
  | { kind: "data-payment"; payee: string; amount: string; settlement?: Settlement }
  | { kind: "info"; message: string }
  | { kind: "error"; message: string };

/**
 * The on-chain actuator. The orchestrator is pure decision logic; all chain
 * writes go through this interface so the agent runs identically in demo mode
 * (LogActuator) and live mode (CasperActuator).
 */
export interface Actuator {
  /** Write a verified identity into the IdentityRegistry. */
  registerIdentity(account: string, risk: number): Promise<void>;
  /** Revoke an identity (e.g. it became sanctioned). */
  revokeIdentity(account: string): Promise<void>;
  /** Authorize an x402 data payment through the vault's SpendPolicy gate. */
  payData(payee: string, amount: string): Promise<Settlement | undefined>;
}
