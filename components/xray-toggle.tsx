'use client';

import { lazy, Suspense, useState } from 'react';

const XrayPanel = lazy(() => import('./xray-panel'));

export function XrayToggle() {
  const [on, setOn] = useState(false);

  function toggle() {
    const next = !on;
    setOn(next);
    document.documentElement.toggleAttribute('data-xray-on', next);
  }

  return (
    <>
      <button
        type="button"
        aria-pressed={on}
        onClick={toggle}
        className="border-ink hover:bg-bloom aria-pressed:bg-ink aria-pressed:text-paper ml-auto min-h-10 border-2 px-4 font-semibold"
      >
        X-ray this page
      </button>
      {on && (
        <Suspense>
          <XrayPanel />
        </Suspense>
      )}
    </>
  );
}
