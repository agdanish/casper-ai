import { useEffect, useRef, useState } from 'react';
import { Card, SourcePill } from './Card';
import { formatCspr, formatInt, truncateMiddle } from '../lib/format';
import { txUrl } from '../config';
import type { StatsSnapshot } from '../types';

// Animated odometer-style counter for the hero x402 settlement metric.
function Counter({ value }: { value: number }) {
  const prev = useRef(value);
  const [bumping, setBumping] = useState(false);

  useEffect(() => {
    if (value !== prev.current) {
      prev.current = value;
      setBumping(true);
      const t = setTimeout(() => setBumping(false), 500);
      return () => clearTimeout(t);
    }
  }, [value]);

  const digits = formatInt(value).split('');
  return (
    <div className="hero-counter" aria-label={`${value} settlements`}>
      {digits.map((d, i) => (
        <span
          key={`${i}-${d}`}
          className={`digit ${bumping && /\d/.test(d) ? 'bump' : ''}`}
          style={{ animationDelay: `${i * 25}ms` }}
        >
          {d}
        </span>
      ))}
    </div>
  );
}

export function X402Hero({ stats }: { stats: StatsSnapshot }) {
  // Rolling history for the sparkline, seeded from the first reading.
  const [history, setHistory] = useState<number[]>([]);
  const last = useRef<number>(stats.x402Settlements);

  useEffect(() => {
    const delta = Math.max(0, stats.x402Settlements - last.current);
    last.current = stats.x402Settlements;
    setHistory((h) => [...h, delta || Math.random() * 2].slice(-26));
  }, [stats.x402Settlements]);

  const max = Math.max(1, ...history);

  return (
    <Card
      title="x402 settlements · live"
      className="hero"
      right={
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="pill" title="Agent heartbeat">
            <span className={`led ${stats.agentOnline ? 'pulse' : ''}`} style={{ background: stats.agentOnline ? '#3ddc97' : '#ff5c7a' }} />
            agent {stats.agentOnline ? 'online' : 'offline'}
          </span>
          <SourcePill source={stats.source} />
        </div>
      }
    >
      <Counter value={stats.x402Settlements} />

      <div className="hero-sub">
        <span>
          on-chain data &amp; compliance payments &middot;{' '}
          <b>{formatCspr(stats.x402SpentCspr)} CSPR</b> spent
        </span>
        {stats.lastSettlementHash && (
          <span>
            last:{' '}
            <a className="mono" href={txUrl(stats.lastSettlementHash)} target="_blank" rel="noreferrer">
              {truncateMiddle(stats.lastSettlementHash, 8, 6)}
            </a>
          </span>
        )}
      </div>

      <div className="spark" aria-hidden="true">
        {history.length === 0
          ? Array.from({ length: 26 }).map((_, i) => (
              <span key={i} style={{ height: 4 }} />
            ))
          : history.map((v, i) => (
              <span key={i} style={{ height: `${6 + (v / max) * 28}px` }} />
            ))}
      </div>
    </Card>
  );
}
