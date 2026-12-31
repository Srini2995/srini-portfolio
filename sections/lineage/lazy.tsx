'use client';

import { Island, lazyWhenNear } from '@/components/island';

const Graph = lazyWhenNear('lineage', () => import('./demo'));
const Rows = lazyWhenNear('rows', () => import('./rows'));

export function LineageDemo() {
  return (
    <Island name="lineage" reserve="min-h-[45rem] lg:min-h-[22rem]">
      <Graph />
    </Island>
  );
}

export function RowsDemo() {
  return (
    <Island name="rows" reserve="min-h-[24.5rem]">
      <Rows />
    </Island>
  );
}
