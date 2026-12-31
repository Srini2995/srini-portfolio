'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { firstOpenDay, sayDay, type Day } from '@/lib/calendar';
import { DatePicker } from './date-picker';
import styles from './health.module.css';

const reasons = ['A check-up', 'Something new', 'Results or follow-up'] as const;
const times = ['9:00', '9:40', '10:20', '11:00', '16:00', '16:40', '17:20', '18:00'] as const;

export function Booking({ today }: { today: Day }) {
  const [reason, setReason] = useState<string>(reasons[0]);
  const [day, setDay] = useState<Day>(() => firstOpenDay(today));
  const [time, setTime] = useState('');
  const [needsTime, setNeedsTime] = useState(false);
  const [booked, setBooked] = useState(false);
  const result = useRef<HTMLHeadingElement>(null);
  const firstTime = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (booked) result.current?.focus();
  }, [booked]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!time) {
      setNeedsTime(true);
      firstTime.current?.focus();
      return;
    }
    setBooked(true);
  }

  if (booked) {
    return (
      <div className={styles.done}>
        <h2 ref={result} tabIndex={-1}>
          You’re booked
        </h2>
        <p>
          {reason}, on {sayDay(day)} at {time}.
        </p>
        <button type="button" className={styles.submit} onClick={() => setBooked(false)}>
          Change it
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={styles.form}>
      <fieldset>
        <legend>What is it for?</legend>
        <div className={styles.options}>
          {reasons.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="reason"
                value={option}
                checked={reason === option}
                onChange={() => setReason(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <DatePicker today={today} value={day} onChange={setDay} />

      <fieldset aria-describedby={needsTime ? 'time-error' : undefined}>
        <legend>What time?</legend>
        <div className={styles.times}>
          {times.map((option, index) => (
            <label key={option}>
              <input
                ref={index === 0 ? firstTime : undefined}
                type="radio"
                name="time"
                value={option}
                checked={time === option}
                onChange={() => {
                  setTime(option);
                  setNeedsTime(false);
                }}
              />
              {option}
            </label>
          ))}
        </div>
        {needsTime && (
          <p id="time-error" role="alert" className={styles.error}>
            Pick a time to finish booking.
          </p>
        )}
      </fieldset>

      <button type="submit" className={styles.submit}>
        Book the visit
      </button>
    </form>
  );
}
