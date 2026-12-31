'use client';

import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type ReactNode,
} from 'react';
import {
  claimLoadedScripts,
  kilobytes,
  readSizes,
  readSizesOnServer,
  recordDemo,
  subscribe,
} from '@/lib/xray';

/**
 * Lazy hydration. The server sends the finished HTML of every demo, so it can be
 * read (and indexed) at once. Its JavaScript is only fetched when the visitor
 * gets near, because React keeps server HTML in place while a lazy part waits.
 */

interface Gate {
  opened: Promise<void>;
  open: () => void;
}

const gates = new Map<string, Gate>();

function gateFor(name: string): Gate {
  const existing = gates.get(name);
  if (existing) return existing;
  let open = () => {};
  const opened = new Promise<void>((resolve) => {
    open = resolve;
  });
  const gate = { opened, open };
  gates.set(name, gate);
  return gate;
}

export function lazyWhenNear(name: string, load: () => Promise<{ default: ComponentType }>) {
  return lazy(async () => {
    if (typeof window === 'undefined') return load();
    await gateFor(name).opened;
    claimLoadedScripts();
    const loaded = await load();
    recordDemo(name, claimLoadedScripts());
    return loaded;
  });
}

interface IslandProps {
  name: string;
  children: ReactNode;
  /**
   * Leave out of the server HTML when a demo means nothing without JavaScript.
   * The space it needs is given by the class, so the page doesn't jump.
   */
  reserve?: string;
}

export function Island({ name, children, reserve }: IslandProps) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const size = useSyncExternalStore(subscribe, readSizes, readSizesOnServer)[name];

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        watcher.disconnect();
        gateFor(name).open();
        setNear(true);
      },
      { rootMargin: '500px 0px' },
    );
    watcher.observe(node);
    return () => watcher.disconnect();
  }, [name]);

  const label = size === undefined ? 'Browser: not loaded yet' : `Browser: ${kilobytes(size)}`;

  return (
    <div ref={box} data-xray="browser" data-xray-label={label} data-island={name}>
      <Suspense fallback={<div className={reserve ?? 'min-h-96'} />}>
        {reserve && !near ? <div className={reserve} /> : children}
      </Suspense>
    </div>
  );
}
