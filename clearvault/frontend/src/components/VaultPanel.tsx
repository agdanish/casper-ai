import { useState } from 'react';
import { Card } from './Card';
import { formatCspr, formatInt, truncateMiddle } from '../lib/format';
import { txUrl } from '../config';
import { deposit, withdraw, type VaultActionResult } from '../lib/vaultApi';
import { mockVault } from '../lib/mock';
import type { WalletState } from '../hooks/useCsprClick';

type Mode = 'deposit' | 'withdraw';

export function VaultPanel({ wallet }: { wallet: WalletState }) {
  const [mode, setMode] = useState<Mode>('deposit');
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<VaultActionResult | null>(null);

  const v = mockVault;

  async function submit() {
    const amt = Number(amount);
    if (!Number.isFinite(amt) || amt <= 0) {
      setResult({ ok: false, message: 'Enter an amount greater than 0.', simulated: true });
      return;
    }
    if (!wallet.connected) {
      setResult({ ok: false, message: 'Connect a wallet first.', simulated: true });
      return;
    }
    setBusy(true);
    setResult(null);
    const fn = mode === 'deposit' ? deposit : withdraw;
    const r = await fn(amt, wallet.publicKey ?? '');
    setResult(r);
    setBusy(false);
    if (r.ok) setAmount('');
  }

  return (
    <Card
      title="Vault"
      right={<span className="pill">APY {v.apyPct.toFixed(1)}%</span>}
    >
      <div className="stat-grid">
        <div className="stat">
          <div className="stat-label">Total value locked</div>
          <div className="stat-value">
            {formatCspr(v.tvlCspr)}
            <span className="unit">CSPR</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-label">Total shares</div>
          <div className="stat-value">{formatInt(v.totalShares)}</div>
          <div className="stat-sub">{v.sharePrice.toFixed(4)} CSPR / share</div>
        </div>
        <div className="stat">
          <div className="stat-label">Your shares</div>
          <div className="stat-value">{formatInt(v.userShares)}</div>
          <div className="stat-sub">{formatCspr(v.userBalanceCspr)} CSPR</div>
        </div>
      </div>

      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="seg">
          <button className={mode === 'deposit' ? 'active' : ''} onClick={() => setMode('deposit')}>
            Deposit
          </button>
          <button className={mode === 'withdraw' ? 'active' : ''} onClick={() => setMode('withdraw')}>
            Withdraw
          </button>
        </div>
        <span className="mock-flag" title="Deposits are gated by the ERC-3643-style IdentityRegistry hook">
          compliance-gated
        </span>
      </div>

      <div className="field">
        <input
          className="input"
          inputMode="decimal"
          placeholder={`Amount to ${mode} (CSPR)`}
          value={amount}
          onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))}
          disabled={busy}
        />
        <button className="btn btn-primary" onClick={submit} disabled={busy}>
          {busy ? 'Submitting…' : mode === 'deposit' ? 'Deposit' : 'Withdraw'}
        </button>
      </div>

      {result && (
        <div className={`note ${result.ok ? 'ok' : 'err'}`}>
          {result.message}
          {result.txHash && (
            <>
              {' '}
              <a className="mono" href={txUrl(result.txHash)} target="_blank" rel="noreferrer">
                {truncateMiddle(result.txHash, 8, 6)} ↗
              </a>
            </>
          )}
          {result.simulated && (
            <div className="mock-flag" style={{ marginTop: 4 }}>
              simulated — set VITE_VAULT_API_URL to wire the live vault
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
