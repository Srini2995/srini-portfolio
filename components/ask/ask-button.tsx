'use client';

import { lazy, Suspense, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import styles from './ask.module.css';

const AskPanel = lazy(() => import('./ask-panel'));

/** Only this button is on the page at first. The assistant itself loads when it is opened. */
export function AskButton() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  function close() {
    // The button is hidden while the panel is open, and a hidden button can't take the focus.
    flushSync(() => setOpen(false));
    button.current?.focus();
  }

  return (
    <div className={styles.corner}>
      <button
        ref={button}
        type="button"
        className={styles.open}
        aria-expanded={open}
        aria-controls="ask-panel"
        hidden={open}
        onClick={() => setOpen(true)}
      >
        Ask about my work
      </button>
      {open && (
        <Suspense fallback={<p className={styles.loading}>Opening</p>}>
          <AskPanel onClose={close} />
        </Suspense>
      )}
    </div>
  );
}
