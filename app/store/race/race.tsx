'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { inr } from '@/lib/format';
import { deliveryFor } from '@/lib/store/cart';
import {
  fieldCount,
  longCheckout,
  priceAt,
  RACE_PRICE,
  shortCheckout,
  type RaceScreen,
} from '@/lib/store/race';
import shop from '../store.module.css';
import styles from './race.module.css';

type Stage = 'ready' | 'long' | 'between' | 'short' | 'done';

const seconds = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
const shortStart = RACE_PRICE + deliveryFor(RACE_PRICE);

interface RoundProps {
  screens: readonly RaceScreen[];
  startPrice: number;
  onFinish: (ms: number) => void;
}

function Round({ screens, startPrice, onFinish }: RoundProps) {
  const [index, setIndex] = useState(0);
  const [filled, setFilled] = useState<Readonly<Record<string, string>>>({});
  const [missing, setMissing] = useState(false);
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const screen = screens[index];

  useEffect(() => {
    started.current = performance.now();
  }, []);

  // Each new screen puts the cursor where the shopper needs it, in both rounds.
  useEffect(() => {
    form.current?.querySelector<HTMLElement>('input, button')?.focus();
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [index]);

  if (!screen) return null;

  function next(event: FormEvent) {
    event.preventDefault();
    if (screen?.fields.some((entry) => !filled[entry.id])) {
      setMissing(true);
      return;
    }
    setMissing(false);
    if (index === screens.length - 1) onFinish(performance.now() - started.current);
    else setIndex(index + 1);
  }

  return (
    <form ref={form} onSubmit={next} className={`${shop.form} ${styles.round}`}>
      <div className={styles.roundHead}>
        <h2>{screen.title}</h2>
        <p>
          Screen {index + 1} of {screens.length}
        </p>
      </div>
      {screen.fields.map((entry) => (
        <div key={entry.id} className={shop.field}>
          <label htmlFor={`race-${entry.id}`}>{entry.label}</label>
          <input
            id={`race-${entry.id}`}
            autoComplete="off"
            value={filled[entry.id] ?? ''}
            aria-invalid={missing && !filled[entry.id] ? true : undefined}
            onChange={(event) => {
              const value = event.target.value ? entry.sample : '';
              setFilled((old) => ({ ...old, [entry.id]: value }));
            }}
          />
        </div>
      ))}
      <p role="alert" className={shop.error}>
        {missing && 'Press any key in each empty field to fill it.'}
      </p>
      <div className={styles.pay}>
        <p className={styles.price}>{inr(priceAt(screens, index, startPrice))}</p>
        {screen.extra && (
          <p>
            {screen.extra.label} added: {inr(screen.extra.amount)}
          </p>
        )}
      </div>
      <button type="submit" className={shop.primary}>
        {screen.button}
      </button>
    </form>
  );
}

export function Race() {
  const [stage, setStage] = useState<Stage>('ready');
  const [times, setTimes] = useState({ long: 0, short: 0 });

  if (stage === 'long') {
    return (
      <Round
        key="long"
        screens={longCheckout}
        startPrice={RACE_PRICE}
        onFinish={(ms) => {
          setTimes({ long: ms, short: 0 });
          setStage('between');
        }}
      />
    );
  }

  if (stage === 'short') {
    return (
      <Round
        key="short"
        screens={shortCheckout}
        startPrice={shortStart}
        onFinish={(ms) => {
          setTimes((old) => ({ ...old, short: ms }));
          setStage('done');
        }}
      />
    );
  }

  if (stage === 'done') {
    const saved = times.long - times.short;
    const rows = [
      { name: 'Your time', long: seconds(times.long), short: seconds(times.short) },
      { name: 'Fields', long: fieldCount(longCheckout), short: fieldCount(shortCheckout) },
      { name: 'Screens', long: longCheckout.length, short: shortCheckout.length },
      { name: 'First price you saw', long: inr(RACE_PRICE), short: inr(shortStart) },
      {
        name: 'What you paid',
        long: inr(priceAt(longCheckout, longCheckout.length - 1, RACE_PRICE)),
        short: inr(shortStart),
      },
    ];
    return (
      <div className={styles.result} role="status">
        <p className={styles.headline}>
          {saved > 0
            ? `The short one was ${seconds(saved)} faster`
            : 'You were faster the long way. Try again?'}
        </p>
        <table className={styles.table}>
          <thead>
            <tr>
              <td />
              <th scope="col">Long</th>
              <th scope="col">Short</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td>{row.long}</td>
                <td>{row.short}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button type="button" className={shop.primary} onClick={() => setStage('ready')}>
          Race again
        </button>
      </div>
    );
  }

  const first = stage === 'ready';
  return (
    <div className={styles.start}>
      {first ? (
        <p>
          One key press fills a whole field, so you’re timing the steps and not your typing. Use Tab
          and Enter if you’re quick.
        </p>
      ) : (
        <p>
          That took <b>{seconds(times.long)}</b>, and the price went up twice on the way. Now the
          short one.
        </p>
      )}
      <button
        type="button"
        className={shop.primary}
        onClick={() => setStage(first ? 'long' : 'short')}
      >
        {first ? 'Start the long checkout' : 'Start the short checkout'}
      </button>
    </div>
  );
}
