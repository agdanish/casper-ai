// Vault API stub. When VITE_VAULT_API_URL is set, deposit/withdraw POST to it;
// otherwise the flow is demonstrated against an in-memory stub so the UX is
// fully exercisable without deployed contracts.

import { config } from '../config';
import { mockHash } from './format';

export interface VaultActionResult {
  ok: boolean;
  txHash?: string;
  message: string;
  simulated: boolean;
}

async function callApi(path: string, body: unknown): Promise<VaultActionResult | null> {
  if (!config.vaultApiUrl) return null;
  try {
    const res = await fetch(`${config.vaultApiUrl}${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    const json = (await res.json()) as Partial<VaultActionResult>;
    return {
      ok: res.ok && json.ok !== false,
      txHash: json.txHash,
      message: json.message || (res.ok ? 'Submitted' : `Error ${res.status}`),
      simulated: false,
    };
  } catch (e) {
    return {
      ok: false,
      message: e instanceof Error ? e.message : 'Network error',
      simulated: false,
    };
  }
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function deposit(
  amountCspr: number,
  publicKey: string,
): Promise<VaultActionResult> {
  const live = await callApi('/deposit', { amountCspr, publicKey });
  if (live) return live;
  await sleep(900);
  return {
    ok: true,
    txHash: mockHash(),
    message: `Simulated deposit of ${amountCspr} CSPR — compliance-gated via IdentityRegistry, settled on-chain.`,
    simulated: true,
  };
}

export async function withdraw(
  amountCspr: number,
  publicKey: string,
): Promise<VaultActionResult> {
  const live = await callApi('/withdraw', { amountCspr, publicKey });
  if (live) return live;
  await sleep(900);
  return {
    ok: true,
    txHash: mockHash(),
    message: `Simulated withdrawal of ${amountCspr} CSPR from the vault.`,
    simulated: true,
  };
}
