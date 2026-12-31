'use client';

import { Island, lazyWhenNear } from '@/components/island';

const Demo = lazyWhenNear('insurance', () => import('./demo'));

export function InsuranceDemo() {
  return (
    <Island name="insurance">
      <Demo />
    </Island>
  );
}
