'use client';

import { Island, lazyWhenNear } from '@/components/island';

const Demo = lazyWhenNear('rewards', () => import('./demo'));

export function RewardsDemo() {
  return (
    <Island name="rewards">
      <Demo />
    </Island>
  );
}
