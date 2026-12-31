'use client';

import { Island, lazyWhenNear } from '@/components/island';

const Graph = lazyWhenNear('lineage', () => import('./demo'));
const Rows = lazyWhenNear('rows', () => import('./rows'));

// "reserve" is each demo's real height at that width, so nothing below moves when it loads.

export function LineageDemo() {
  return (
    <Island
      name="lineage"
      reserve="min-h-[48.75rem] min-[25rem]:min-h-[47rem] md:min-h-[45.375rem] lg:min-h-[25.375rem] xl:min-h-[23.75rem]"
    >
      <Graph />
    </Island>
  );
}

export function RowsDemo() {
  return (
    <Island name="rows" reserve="min-h-[26.25rem] sm:min-h-[23.75rem]">
      <Rows />
    </Island>
  );
}
