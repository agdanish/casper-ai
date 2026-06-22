import { useEffect, useState } from 'react';
import { Card, SourcePill } from './Card';
import { formatCspr, formatInt } from '../lib/format';
import { mockSpendPolicy } from '../lib/mock';
import type { SpendPolicyStatus } from '../types';

export function SpendPolicyChip() {
  const [status, setStatus] = useState<SpendPolicyStatus>(() => mockSpendPolicy());

  useEffect(() => {
    const id = setInterval(() => setStatus(mockSpendPolicy()), 6000);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, status.dailyCapCspr - status.spentTodayCspr);
  const usedPct = Math.min(100, (status.spentTodayCspr / status.dailyCapCspr) * 100);
  const near = usedPct > 80;

  return (
    <Card
      title="SpendPolicy"
      right={
        <span className="pill" style={{ color: near ? '#f4b740' : '#3ddc97' }}>
          <span className="led" /> {near ? 'near cap' : 'within caps'}
        </span>
      }
    >
      <div className="kv">
        <span className="k">Per-call cap</span>
        <span className="v">{formatCspr(status.perCallCapCspr)} CSPR</span>
      </div>
      <div className="kv">
        <span className="k">Daily cap</span>
        <span className="v">{formatCspr(status.dailyCapCspr)} CSPR</span>
      </div>
      <div className="kv">
        <span className="k">Spent today</span>
        <span className="v">{formatCspr(status.spentTodayCspr)} CSPR</span>
      </div>
      <div className="kv">
        <span className="k">Remaining today</span>
        <span className="v" style={{ color: near ? '#f4b740' : '#3ddc97' }}>
          {formatCspr(remaining)} CSPR
        </span>
      </div>

      <div className="gauge" title={`${usedPct.toFixed(0)}% of daily cap used`}>
        <i style={{ width: `${usedPct}%`, background: near ? 'linear-gradient(90deg,#f4b740,#ff5c7a)' : undefined }} />
      </div>
      <div className="note" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>{usedPct.toFixed(0)}% of daily cap used</span>
        <span>{formatInt(status.callsToday)} paid calls today</span>
      </div>
      <div className="mock-flag" style={{ marginTop: 8 }}>
        mock — overridable via VITE_SPEND_* (on-chain SpendPolicy once deployed)
      </div>
      <SourcePill source={status.source} />
    </Card>
  );
}
