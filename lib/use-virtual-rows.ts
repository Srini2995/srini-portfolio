import { useState, type RefObject } from 'react';

interface Options {
  count: number;
  rowHeight: number;
  viewHeight: number;
  /** Extra rows above and below, so fast scrolling doesn't show gaps. */
  spare?: number;
}

export function visibleRange(
  scrollTop: number,
  { count, rowHeight, viewHeight, spare = 6 }: Options,
) {
  const top = Math.floor(scrollTop / rowHeight);
  const visible = Math.ceil(viewHeight / rowHeight);
  return {
    first: Math.max(0, Math.min(top, count - visible) - spare),
    last: Math.min(count - 1, top + visible + spare),
  };
}

/** Draws only the rows in view. State changes when the range does, not on every pixel. */
export function useVirtualRows(box: RefObject<HTMLElement | null>, options: Options) {
  const [range, setRange] = useState(() => visibleRange(0, options));

  function onScroll() {
    const next = visibleRange(box.current?.scrollTop ?? 0, options);
    setRange((old) => (old.first === next.first && old.last === next.last ? old : next));
  }

  function scrollTo(index: number) {
    const safe = Math.min(Math.max(index, 0), options.count - 1);
    box.current?.scrollTo({ top: safe * options.rowHeight });
  }

  return { ...range, onScroll, scrollTo };
}
