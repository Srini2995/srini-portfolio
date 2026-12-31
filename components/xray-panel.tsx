'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { onCLS, onINP, onLCP, type Metric } from 'web-vitals';
import { kilobytes, readSizes, readSizesOnServer, subscribe, totalScriptBytes } from '@/lib/xray';

type Vital = 'LCP' | 'INP' | 'CLS';

const vitals: readonly { id: Vital; name: string; show: (value: number) => string }[] = [
  {
    id: 'LCP',
    name: 'Main content shown after',
    show: (value) => `${(value / 1000).toFixed(2)} s`,
  },
  { id: 'INP', name: 'Slowest reply to a tap or key', show: (value) => `${Math.round(value)} ms` },
  { id: 'CLS', name: 'Layout movement', show: (value) => value.toFixed(3) },
];

export default function XrayPanel() {
  const [values, setValues] = useState<Partial<Record<Vital, number>>>({});
  const [bytes, setBytes] = useState(totalScriptBytes);
  const sizes = useSyncExternalStore(subscribe, readSizes, readSizesOnServer);

  useEffect(() => {
    const save = ({ name, value }: Metric) => setValues((old) => ({ ...old, [name]: value }));
    onLCP(save, { reportAllChanges: true });
    onINP(save, { reportAllChanges: true });
    onCLS(save, { reportAllChanges: true });

    const watcher = new PerformanceObserver(() => setBytes(totalScriptBytes()));
    watcher.observe({ type: 'resource' });
    return () => watcher.disconnect();
  }, []);

  return (
    <section
      aria-label="X-ray results"
      className="border-ink bg-paper text-ink fixed inset-x-0 bottom-0 z-50 border-t-2 text-[0.9375rem]"
    >
      <div className="wrap flex flex-wrap gap-x-8 gap-y-1 py-3">
        <p className="w-full font-semibold">
          Measured in your browser, on this visit. Blue parts are HTML from the server. Pink parts
          also run here.
        </p>
        <dl className="flex flex-wrap gap-x-8 gap-y-1 tabular-nums">
          {vitals.map(({ id, name, show }) => {
            const value = values[id];
            return (
              <div key={id} className="flex gap-2">
                <dt>{name}</dt>
                <dd className="font-bold">{value === undefined ? 'waiting' : show(value)}</dd>
              </div>
            );
          })}
          <div className="flex gap-2">
            <dt>JavaScript so far</dt>
            <dd className="font-bold">{kilobytes(bytes)}</dd>
          </div>
          <div className="flex gap-2">
            <dt>Demos loaded</dt>
            <dd className="font-bold">{Object.keys(sizes).length}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
