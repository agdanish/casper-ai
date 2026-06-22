// Centralised, typed access to VITE_* config with sensible demo fallbacks.

const env = import.meta.env;

function num(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export const config = {
  network: env.VITE_CASPER_NETWORK || 'casper-test',
  explorerBase: (env.VITE_EXPLORER_BASE || 'https://testnet.cspr.live').replace(/\/$/, ''),

  statsUrl: env.VITE_STATS_URL || 'http://localhost:4031/health',
  statsPollMs: num(env.VITE_STATS_POLL_MS, 4000),

  complianceUrl: env.VITE_COMPLIANCE_URL || '',
  activityUrl: env.VITE_ACTIVITY_URL || '',
  vaultApiUrl: (env.VITE_VAULT_API_URL || '').replace(/\/$/, ''),

  csprclickAppId: env.VITE_CSPRCLICK_APP_ID || 'clearvault',
  csprclickScript:
    env.VITE_CSPRCLICK_SCRIPT ||
    'https://cdn.cspr.click/ui/v2.1.0/csprclick-client-2.1.0.js',

  vaultContractHash: env.VITE_VAULT_CONTRACT_HASH || '',
  identityRegistryHash: env.VITE_IDENTITY_REGISTRY_HASH || '',
  spendPolicyHash: env.VITE_SPEND_POLICY_HASH || '',

  spendPerCallCap: num(env.VITE_SPEND_PER_CALL_CAP, 5),
  spendDailyCap: num(env.VITE_SPEND_DAILY_CAP, 250),
} as const;

export function txUrl(hash: string): string {
  return `${config.explorerBase}/transaction/${hash}`;
}

export function deployUrl(hash: string): string {
  return `${config.explorerBase}/deploy/${hash}`;
}
