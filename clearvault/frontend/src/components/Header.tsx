import { config } from '../config';
import { truncateMiddle } from '../lib/format';
import type { WalletState } from '../hooks/useCsprClick';

export function Header({ wallet }: { wallet: WalletState }) {
  return (
    <header className="header">
      <div className="brand">
        <svg className="brand-logo" viewBox="0 0 64 64" aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#0d1521" />
          <path
            d="M32 10 L52 20 V34 C52 46 43 53 32 56 C21 53 12 46 12 34 V20 Z"
            fill="none"
            stroke="#3ddc97"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M24 32 l6 7 11 -14"
            fill="none"
            stroke="#3ddc97"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div>
          <div className="brand-name">
            Clear<span className="accent">Vault</span>
          </div>
          <div className="brand-tag">
            The autonomous, compliant RWA vault · every decision settles on-chain via x402
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="pill" title={`Casper network: ${config.network}`}>
          <span className="led" style={{ background: '#4aa8ff' }} />
          {config.network}
        </span>
        {wallet.connected ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="pill live" title={wallet.publicKey ?? ''}>
              <span className="led" />
              {truncateMiddle(wallet.publicKey ?? '', 6, 6)}
              {wallet.demo ? ' · demo' : ''}
            </span>
            <button className="btn btn-ghost btn-sm" onClick={wallet.disconnect}>
              Disconnect
            </button>
          </div>
        ) : (
          <button className="btn btn-primary" onClick={wallet.connect}>
            <WalletIcon /> Connect Wallet
          </button>
        )}
      </div>
    </header>
  );
}

function WalletIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="2" />
      <path d="M3 9h18" stroke="currentColor" strokeWidth="2" />
      <circle cx="16.5" cy="13" r="1.5" fill="currentColor" />
    </svg>
  );
}
