import { useEffect, useState } from 'react';

// Generic feed hook: seeds an initial list, then periodically prepends a new
// item from `tick()`, capping the list length. Used by both the compliance and
// activity panels for their live-feeling mock streams.
export function usePolledFeed<T>(
  seed: () => T[],
  tick: () => T,
  intervalMs: number,
  cap = 12,
): T[] {
  const [items, setItems] = useState<T[]>(() => seed());

  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) => [tick(), ...prev].slice(0, cap));
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, cap]);

  return items;
}
