'use client';

import { useEffect, useReducer, useState, type CSSProperties } from 'react';
import { useDemoCommands } from '@/lib/assistant/bridge';
import {
  chosenServices,
  initialPlan,
  planReducer,
  services,
  totalDays,
  type FixedSet,
  type PlanAction,
} from '@/lib/orchestration';
import styles from './logistics.module.css';

const sets: readonly { id: FixedSet; label: string }[] = [
  { id: 'standard', label: 'Standard' },
  { id: 'international', label: 'International' },
  { id: 'coldChain', label: 'Cold chain' },
];

const STEP_MS = 900;

export default function ShipmentPlanner() {
  const [plan, dispatch] = useReducer(planReducer, initialPlan);
  /** Which stop the parcel is at. Null means it has not left yet. */
  const [stop, setStop] = useState<number | null>(null);

  const stops = chosenServices(plan.chosen);
  const last = stops.length - 1;
  const moving = stop !== null && stop < last;
  const arrived = stop === last;

  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => setStop((at) => (at === null ? null : at + 1)), STEP_MS);
    return () => clearTimeout(timer);
    // "stop" is listed so each arrival starts the next leg.
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [moving, stop]);

  function change(action: PlanAction) {
    dispatch(action);
    setStop(null);
  }

  useDemoCommands('logistics', (command) => {
    dispatch({ type: 'useSet', set: command.set });
    setStop(0);
  });

  const days = totalDays(plan.chosen);
  const current = stop === null ? undefined : stops[stop];
  const message = arrived
    ? `Delivered after ${days} days.`
    : current
      ? `${current.name}: ${current.detail.toLowerCase()}.`
      : plan.note || `${stops.length} services, ${days} days.`;

  return (
    <div className={styles.board}>
      <div className={styles.controls}>
        <div role="group" aria-label="Fixed sets" className={styles.sets}>
          {sets.map((set) => (
            <button
              key={set.id}
              type="button"
              aria-pressed={plan.mode === set.id}
              onClick={() => change({ type: 'useSet', set: set.id })}
            >
              {set.label}
            </button>
          ))}
        </div>
        <fieldset className={styles.services}>
          <legend>Or pick your own</legend>
          {services.map((service) => (
            <label key={service.id}>
              <input
                type="checkbox"
                checked={plan.chosen.includes(service.id)}
                onChange={() => change({ type: 'toggle', id: service.id })}
              />
              {service.name}
            </label>
          ))}
        </fieldset>
      </div>

      <ol
        className={styles.route}
        style={
          {
            '--stops': stops.length,
            '--at': stop ?? 0,
            '--done': last === 0 ? 1 : (stop ?? 0) / last,
          } as CSSProperties
        }
      >
        {stops.map((service, index) => (
          <li
            key={service.id}
            className={styles.stop}
            data-reached={stop !== null && index <= stop}
            aria-current={stop === index ? 'step' : undefined}
          >
            <span className={styles.stopName}>{service.name}</span>
            <span className={styles.stopDetail}>{service.detail}</span>
            <span className={styles.stopDays}>
              {service.days === 1 ? '1 day' : `${service.days} days`}
            </span>
          </li>
        ))}
        <li aria-hidden="true" className={styles.parcel} data-out={stop !== null} />
      </ol>

      <div className={styles.footer}>
        <p role="status">{message}</p>
        <button type="button" className={styles.send} disabled={moving} onClick={() => setStop(0)}>
          {arrived ? 'Send another' : 'Send the shipment'}
        </button>
      </div>
    </div>
  );
}
