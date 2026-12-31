'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  addMonths,
  isOpen,
  monthGrid,
  moveByKey,
  sayDay,
  sayMonth,
  weekday,
  type Day,
} from '@/lib/calendar';
import styles from './health.module.css';

const weekdays = [
  ['Mo', 'Monday'],
  ['Tu', 'Tuesday'],
  ['We', 'Wednesday'],
  ['Th', 'Thursday'],
  ['Fr', 'Friday'],
  ['Sa', 'Saturday'],
  ['Su', 'Sunday'],
] as const;

interface Props {
  today: Day;
  value: Day;
  onChange: (day: Day) => void;
}

export function DatePicker({ today, value, onChange }: Props) {
  /** The day the keyboard is on. Only this one is in the tab order. */
  const [cursor, setCursor] = useState(value);
  const moveFocus = useRef(false);
  const grid = useRef<HTMLTableElement>(null);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-day="${cursor}"]`)?.focus();
  }, [cursor]);

  function press(event: KeyboardEvent) {
    const next = moveByKey(cursor, event.key);
    if (!next) return;
    event.preventDefault();
    if (next < today) return;
    moveFocus.current = true;
    setCursor(next);
  }

  function pick(day: Day) {
    setCursor(day);
    if (isOpen(day, today)) onChange(day);
  }

  function label(day: Day) {
    if (isOpen(day, today)) return sayDay(day);
    return `${sayDay(day)}, ${weekday(day) === 6 ? 'closed on Sundays' : 'not available'}`;
  }

  const previous = addMonths(cursor, -1);
  const hasPrevious = previous.slice(0, 7) >= today.slice(0, 7);

  return (
    <section aria-labelledby="day-title" className={styles.picker}>
      <h2 id="day-title">Which day?</h2>
      <div className={styles.month}>
        <button
          type="button"
          aria-label="Month before"
          disabled={!hasPrevious}
          onClick={() => setCursor(previous < today ? today : previous)}
        >
          ‹
        </button>
        <p id="month-name" aria-live="polite">
          {sayMonth(cursor)}
        </p>
        <button
          type="button"
          aria-label="Month after"
          onClick={() => setCursor(addMonths(cursor, 1))}
        >
          ›
        </button>
      </div>
      {/* A table that works as a grid is the pattern WAI-ARIA describes for date pickers. */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role */}
      <table ref={grid} role="grid" aria-labelledby="month-name" onKeyDown={press}>
        <thead>
          <tr>
            {weekdays.map(([short, long]) => (
              <th key={short} scope="col" abbr={long}>
                {short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthGrid(cursor).map((week) => (
            <tr key={week.find(Boolean)}>
              {week.map((day, index) =>
                day ? (
                  <td key={day} aria-selected={day === value}>
                    <button
                      type="button"
                      data-day={day}
                      tabIndex={day === cursor ? 0 : -1}
                      aria-label={label(day)}
                      aria-disabled={!isOpen(day, today)}
                      aria-current={day === today ? 'date' : undefined}
                      onClick={() => pick(day)}
                    >
                      {Number(day.slice(8))}
                    </button>
                  </td>
                ) : (
                  // oxlint-disable-next-line react/no-array-index-key
                  <td key={`empty-${index}`} />
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status" className={styles.picked}>
        {sayDay(value)}
      </p>
    </section>
  );
}
