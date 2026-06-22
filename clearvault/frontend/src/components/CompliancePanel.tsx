import { Card, SourcePill } from './Card';
import { timeAgo } from '../lib/format';
import { usePolledFeed } from '../hooks/usePolledFeed';
import { makeComplianceSeed, makeComplianceTick } from '../lib/mock';
import type { ComplianceRecord } from '../types';

function riskColor(score: number): string {
  if (score >= 66) return '#ff5c7a';
  if (score >= 33) return '#f4b740';
  return '#3ddc97';
}

export function CompliancePanel() {
  const records = usePolledFeed<ComplianceRecord>(
    () => makeComplianceSeed(6),
    makeComplianceTick,
    7000,
    10,
  );

  return (
    <Card
      title="Compliance · IdentityRegistry"
      right={<SourcePill source="mock" />}
    >
      <div className="feed">
        {records.map((r) => (
          <div className="row" key={r.id}>
            <div
              className="row-icon"
              style={{ color: r.decision === 'allow' ? '#3ddc97' : '#ff5c7a' }}
            >
              {r.decision === 'allow' ? '✓' : '✕'}
            </div>
            <div className="row-main">
              <div className="row-label">{r.reason}</div>
              <div className="row-meta">
                <span className="mono">{r.subject}</span>
                <span>·</span>
                <span>{timeAgo(r.at)}</span>
              </div>
            </div>
            <div className="row-right">
              <span className={`pill ${r.decision}`} style={{ marginBottom: 4 }}>
                {r.decision}
              </span>
              <div className="risk-bar" title={`risk ${r.riskScore}/100`}>
                <i style={{ width: `${r.riskScore}%`, background: riskColor(r.riskScore) }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
