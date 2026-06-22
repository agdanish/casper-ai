// Shared domain types for the ClearVault dashboard.

export interface VaultState {
  // All CSPR amounts are expressed as whole CSPR (not motes) for display.
  tvlCspr: number;
  totalShares: number;
  userShares: number;
  userBalanceCspr: number;
  sharePrice: number; // CSPR per share
  apyPct: number;
}

export interface StatsSnapshot {
  // Hero metric: cumulative count of x402 data/compliance settlements paid
  // by the agent, plus the total spent.
  x402Settlements: number;
  x402SpentCspr: number;
  lastSettlementHash?: string;
  agentOnline: boolean;
  source: 'live' | 'mock';
}

export type ComplianceDecision = 'allow' | 'deny';

export interface ComplianceRecord {
  id: string;
  subject: string; // truncated public key / account hash
  decision: ComplianceDecision;
  riskScore: number; // 0-100
  reason: string;
  at: number; // epoch ms
}

export type ActivityKind =
  | 'deposit'
  | 'withdraw'
  | 'rebalance'
  | 'x402_settle'
  | 'compliance_check'
  | 'policy_check';

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  label: string;
  amountCspr?: number;
  txHash?: string;
  at: number; // epoch ms
}

export interface SpendPolicyStatus {
  perCallCapCspr: number;
  dailyCapCspr: number;
  spentTodayCspr: number;
  callsToday: number;
  source: 'live' | 'mock';
}
