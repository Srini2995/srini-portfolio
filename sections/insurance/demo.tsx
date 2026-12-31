'use client';

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { useDemoCommands } from '@/lib/assistant/bridge';
import { MAX_AGE, monthlyPrice, type Animal, type Cover } from '@/lib/quote';
import styles from './insurance.module.css';

const animals: readonly { id: Animal; label: string }[] = [
  { id: 'dog', label: 'Dog' },
  { id: 'cat', label: 'Cat' },
  { id: 'horse', label: 'Horse' },
];
const covers: readonly { id: Cover; label: string }[] = [
  { id: 'basic', label: 'Basic' },
  { id: 'full', label: 'Full' },
];

const clamp = (value: number) => Math.min(100, Math.max(0, value));
const START = 58;

export default function InsuranceForm() {
  const [animal, setAnimal] = useState<Animal>('dog');
  const [age, setAge] = useState(4);
  const [cover, setCover] = useState<Cover>('basic');
  /** How much has been moved to React, from 0 to 100. */
  const [migrated, setMigrated] = useState(START);
  const frame = useRef<HTMLDivElement>(null);

  useDemoCommands('insurance', (command) => {
    if (command.animal) setAnimal(command.animal);
    if (command.age !== undefined) setAge(command.age);
    if (command.cover) setCover(command.cover);
    setMigrated(100);
  });

  const price = monthlyPrice({ animal, age, cover });
  const priceText = `SEK ${price} a month`;

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId) || !frame.current) return;
    const { left, width } = frame.current.getBoundingClientRect();
    setMigrated(Math.round(clamp(100 - ((event.clientX - left) / width) * 100)));
  }

  function press(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, number> = {
      ArrowLeft: migrated + 5,
      ArrowUp: migrated + 5,
      ArrowRight: migrated - 5,
      ArrowDown: migrated - 5,
      Home: 0,
      End: 100,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setMigrated(clamp(next));
  }

  return (
    <div>
      <div
        ref={frame}
        className={styles.frame}
        style={{ '--cut': `${100 - migrated}%` } as CSSProperties}
      >
        <div className={styles.old} aria-hidden="true" inert>
          <p className={styles.oldBar}>Animal insurance - Get a quote</p>
          <p className={styles.oldRow}>
            <span>Type of animal:</span>
            <span className={styles.oldInput}>{animals.find((a) => a.id === animal)?.label}</span>
          </p>
          <p className={styles.oldRow}>
            <span>Age (years):</span>
            <span className={styles.oldInput}>{age}</span>
          </p>
          <p className={styles.oldRow}>
            <span>Cover:</span>
            <span className={styles.oldInput}>{covers.find((c) => c.id === cover)?.label}</span>
          </p>
          <p className={styles.oldRow}>
            <span>Your price:</span>
            <span>
              <b>{priceText}</b>
            </span>
          </p>
        </div>

        <form className={styles.new} onSubmit={(event) => event.preventDefault()}>
          <p className={styles.newBar}>Insure your animal</p>
          <fieldset className={styles.newRow}>
            <legend className={styles.label}>Animal</legend>
            <div className={styles.choices}>
              {animals.map((option) => (
                <label key={option.id} className={styles.choice}>
                  <input
                    type="radio"
                    name="animal"
                    value={option.id}
                    checked={animal === option.id}
                    onChange={() => setAnimal(option.id)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className={styles.newRow}>
            <label className={styles.label} htmlFor="animal-age">
              Age
            </label>
            <div className={styles.age}>
              <input
                id="animal-age"
                type="range"
                min={0}
                max={MAX_AGE}
                value={age}
                aria-valuetext={age === 1 ? '1 year' : `${age} years`}
                onChange={(event) => setAge(event.target.valueAsNumber)}
              />
              <span aria-hidden="true">{age}</span>
            </div>
          </div>
          <fieldset className={styles.newRow}>
            <legend className={styles.label}>Cover</legend>
            <div className={styles.choices}>
              {covers.map((option) => (
                <label key={option.id} className={styles.choice}>
                  <input
                    type="radio"
                    name="cover"
                    value={option.id}
                    checked={cover === option.id}
                    onChange={() => setCover(option.id)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className={styles.newRow}>
            <span className={styles.label}>Price</span>
            <output className={styles.price} htmlFor="animal-age">
              {priceText}
            </output>
          </div>
        </form>

        <div
          role="slider"
          tabIndex={0}
          aria-label="Migrated to React"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={migrated}
          aria-valuetext={`${migrated}% migrated`}
          className={styles.handle}
          onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
          onPointerMove={drag}
          onKeyDown={press}
        >
          <span className={styles.grip} aria-hidden="true" />
        </div>
      </div>
      <p className={styles.status}>
        {migrated === 100
          ? 'Fully migrated. The old page can be switched off.'
          : `${migrated}% migrated. Drag the bar to the left to finish the job.`}
      </p>
    </div>
  );
}
