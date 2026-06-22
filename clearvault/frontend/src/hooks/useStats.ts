import { useEffect, useRef, useState } from 'react';
import type { StatsSnapshot } from '../types';
import { config } from '../config';
import { mockStats } from '../lib/mock';

// Best-effort mapping from an unknown JSON shape (the agent /health response)
// into our StatsSnapshot. Tolerant of several field names so it works against
// the reference agent without a hard contract.
function adapt(json: unknown): StatsSnapshot | null {
  if (!json || typeof json !== 'object') return null;
  const o = json as Record<string, unknown>;
  const pick = (...keys: string[]): number | undefined => {
    for (const k of keys) {
      const v = o[k];
      if (typeof v === 'number') return v;
      if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) return Number(v);
    }
    return undefined;
  };
  const settlements = pick('x402Settlements', 'settlements', 'payments', 'count', 'total');
  if (settlements === undefined) return null;
  return {
    x402Settlements: settlements,
    x402SpentCspr: pick('x402SpentCspr', 'spent', 'spentCspr', 'totalSpent') ?? 0,
    lastSettlementHash:
      (typeof o.lastSettlementHash === 'string' && o.lastSettlementHash) ||
      (typeof o.lastHash === 'string' && o.lastHash) ||
      undefined,
    agentOnline: o.status === 'ok' || o.online === true || o.healthy === true || true,
    source: 'live',
  };
}

export function useStats(): StatsSnapshot {
  const [snapshot, setSnapshot] = useState<StatsSnapshot>(() => mockStats());
  const liveRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function poll() {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 2500);
        const res = await fetch(config.statsUrl, { signal: ctrl.signal });
        clearTimeout(t);
        if (!res.ok) throw new Error(`status ${res.status}`);
        const json = await res.json();
        const adapted = adapt(json);
        if (adapted && !cancelled) {
          liveRef.current = true;
          setSnapshot(adapted);
          return;
        }
        throw new Error('unrecognised stats shape');
      } catch {
        // Live endpoint unavailable — fall back to the animated mock feed.
        if (!cancelled && !liveRef.current) setSnapshot(mockStats());
      }
    }

    poll();
    const id = setInterval(poll, config.statsPollMs);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return snapshot;
}
