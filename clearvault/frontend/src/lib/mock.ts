// In-memory mock feeds. Clearly labelled as MOCK in the UI; everything here is
// overridable by pointing the matching VITE_* endpoint at a live service.

import type {
  ActivityItem,
  ComplianceRecord,
  SpendPolicyStatus,
  StatsSnapshot,
  VaultState,
} from '../types';
import { config } from '../config';
import { mockHash } from './format';

export const mockVault: VaultState = {
  tvlCspr: 1_284_500,
  totalShares: 1_210_000,
  userShares: 4_200,
  userBalanceCspr: 4_458.6,
  sharePrice: 1.0616,
  apyPct: 7.4,
};

const SUBJECTS = [
  '0202a1b3…9f4c',
  '01f7c0de…12ab',
  '0188bb91…77e0',
  '0203fa55…aa19',
  '01d4e2c8…b3f1',
];

const DENY_REASONS = [
  'Sanctions list match (OFAC SDN)',
  'High-risk jurisdiction',
  'Unverified identity claim',
  'Mixer-linked source of funds',
];
const ALLOW_REASONS = [
  'KYC verified · low risk',
  'Accredited investor · cleared',
  'Identity claim valid',
  'Whitelisted via IdentityRegistry',
];

export function makeComplianceSeed(n = 6): ComplianceRecord[] {
  const out: ComplianceRecord[] = [];
  for (let i = 0; i < n; i++) {
    const deny = Math.random() < 0.28;
    const risk = deny
      ? 62 + Math.floor(Math.random() * 38)
      : Math.floor(Math.random() * 35);
    out.push({
      id: `cmp-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      subject: SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)],
      decision: deny ? 'deny' : 'allow',
      riskScore: risk,
      reason: deny
        ? DENY_REASONS[Math.floor(Math.random() * DENY_REASONS.length)]
        : ALLOW_REASONS[Math.floor(Math.random() * ALLOW_REASONS.length)],
      at: Date.now() - i * (45_000 + Math.floor(Math.random() * 90_000)),
    });
  }
  return out;
}

export function makeComplianceTick(): ComplianceRecord {
  return makeComplianceSeed(1)[0];
}

const ACTIVITY_TEMPLATES: Array<Pick<ActivityItem, 'kind' | 'label'> & { amt?: () => number }> = [
  { kind: 'x402_settle', label: 'x402 settlement · compliance query', amt: () => round(0.05 + Math.random() * 0.4) },
  { kind: 'x402_settle', label: 'x402 settlement · price oracle', amt: () => round(0.05 + Math.random() * 0.3) },
  { kind: 'compliance_check', label: 'IdentityRegistry screening' },
  { kind: 'rebalance', label: 'Agent rebalance · yield route', amt: () => round(500 + Math.random() * 4000) },
  { kind: 'policy_check', label: 'SpendPolicy check · within caps' },
  { kind: 'deposit', label: 'Vault deposit (compliance-gated)', amt: () => round(100 + Math.random() * 5000) },
  { kind: 'withdraw', label: 'Vault withdrawal', amt: () => round(50 + Math.random() * 2500) },
];

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

export function makeActivitySeed(n = 8): ActivityItem[] {
  const out: ActivityItem[] = [];
  for (let i = 0; i < n; i++) {
    const t = ACTIVITY_TEMPLATES[Math.floor(Math.random() * ACTIVITY_TEMPLATES.length)];
    out.push(buildActivity(t, Date.now() - i * (30_000 + Math.floor(Math.random() * 60_000))));
  }
  return out;
}

export function makeActivityTick(): ActivityItem {
  const t = ACTIVITY_TEMPLATES[Math.floor(Math.random() * ACTIVITY_TEMPLATES.length)];
  return buildActivity(t, Date.now());
}

function buildActivity(
  t: Pick<ActivityItem, 'kind' | 'label'> & { amt?: () => number },
  at: number,
): ActivityItem {
  const hasHash = t.kind !== 'policy_check';
  return {
    id: `act-${at}-${Math.random().toString(36).slice(2, 7)}`,
    kind: t.kind,
    label: t.label,
    amountCspr: t.amt ? t.amt() : undefined,
    txHash: hasHash ? mockHash() : undefined,
    at,
  };
}

let mockSettlements = 18_472;
let mockSpent = 412.83;

export function mockStats(): StatsSnapshot {
  // Drift upward so the hero counter feels alive even without a live agent.
  mockSettlements += Math.floor(Math.random() * 4);
  mockSpent = Math.round((mockSpent + Math.random() * 0.6) * 100) / 100;
  return {
    x402Settlements: mockSettlements,
    x402SpentCspr: mockSpent,
    lastSettlementHash: mockHash(),
    agentOnline: true,
    source: 'mock',
  };
}

let spentToday = 86.4;
let callsToday = 213;

export function mockSpendPolicy(): SpendPolicyStatus {
  spentToday = Math.min(config.spendDailyCap, Math.round((spentToday + Math.random() * 0.4) * 100) / 100);
  callsToday += Math.random() < 0.4 ? 1 : 0;
  return {
    perCallCapCspr: config.spendPerCallCap,
    dailyCapCspr: config.spendDailyCap,
    spentTodayCspr: spentToday,
    callsToday,
    source: 'mock',
  };
}
