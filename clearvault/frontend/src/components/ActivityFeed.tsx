import { Card, SourcePill } from './Card';
import { formatCspr, timeAgo, truncateMiddle } from '../lib/format';
import { txUrl } from '../config';
import { usePolledFeed } from '../hooks/usePolledFeed';
import { makeActivitySeed, makeActivityTick } from '../lib/mock';
import type { ActivityItem, ActivityKind } from '../types';

const ICONS: Record<ActivityKind, { glyph: string; color: string }> = {
  deposit: { glyph: '↓', color: '#3ddc97' },
  withdraw: { glyph: '↑', color: '#4aa8ff' },
  rebalance: { glyph: '⇄', color: '#9d8cff' },
  x402_settle: { glyph: '⚡', color: '#3ddc97' },
  compliance_check: { glyph: '◈', color: '#f4b740' },
  policy_check: { glyph: '⛨', color: '#4aa8ff' },
};

export function ActivityFeed() {
  const items = usePolledFeed<ActivityItem>(
    () => makeActivitySeed(8),
    makeActivityTick,
    5000,
    12,
  );

  return (
    <Card title="Activity · on-chain" right={<SourcePill source="mock" />}>
      <div className="feed">
        {items.map((it) => {
          const icon = ICONS[it.kind];
          return (
            <div className="row" key={it.id}>
              <div className="row-icon" style={{ color: icon.color }}>
                {icon.glyph}
              </div>
              <div className="row-main">
                <div className="row-label">{it.label}</div>
                <div className="row-meta">
                  <span>{timeAgo(it.at)}</span>
                  {it.txHash && (
                    <>
                      <span>·</span>
                      <a className="mono" href={txUrl(it.txHash)} target="_blank" rel="noreferrer">
                        {truncateMiddle(it.txHash, 6, 6)} ↗
                      </a>
                    </>
                  )}
                </div>
              </div>
              {it.amountCspr !== undefined && (
                <div className="row-right">
                  {formatCspr(it.amountCspr)}
                  <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>CSPR</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
