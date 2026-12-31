'use client';

import { Island, lazyWhenNear } from '@/components/island';

const Demo = lazyWhenNear('logistics', () => import('./demo'));

export function LogisticsDemo() {
  return (
    <Island name="logistics">
      <Demo />
    </Island>
  );
}
