import { Header } from './components/Header';
import { X402Hero } from './components/X402Hero';
import { VaultPanel } from './components/VaultPanel';
import { CompliancePanel } from './components/CompliancePanel';
import { ActivityFeed } from './components/ActivityFeed';
import { SpendPolicyChip } from './components/SpendPolicyChip';
import { useCsprClick } from './hooks/useCsprClick';
import { useStats } from './hooks/useStats';
import { config } from './config';

export default function App() {
  const wallet = useCsprClick();
  const stats = useStats();

  return (
    <div className="app">
      <Header wallet={wallet} />

      <div className="grid">
        <div className="col-12">
          <X402Hero stats={stats} />
        </div>

        <div className="col-7">
          <VaultPanel wallet={wallet} />
        </div>
        <div className="col-5">
          <SpendPolicyChip />
        </div>

        <div className="col-7">
          <ActivityFeed />
        </div>
        <div className="col-5">
          <CompliancePanel />
        </div>
      </div>

      <footer className="footer">
        ClearVault · Casper Agentic Buildathon 2026 — the first autonomous, compliance-gated DeFi
        vault on Casper.
        <br />
        Stats poll <code>{config.statsUrl}</code> · network <code>{config.network}</code> · panels
        labelled <span style={{ color: 'var(--warn)' }}>mock</span> fall back to live endpoints when
        configured.
      </footer>
    </div>
  );
}
