'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ROW_COUNT, rowAt } from '@/lib/lineage';
import { useVirtualRows } from '@/lib/use-virtual-rows';
import styles from './lineage.module.css';

const ROW_HEIGHT = 36;
const VIEW_HEIGHT = 324;
const count = new Intl.NumberFormat('en-GB');

export default function Rows() {
  const box = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState('');
  const { first, last, onScroll, scrollTo } = useVirtualRows(box, {
    count: ROW_COUNT,
    rowHeight: ROW_HEIGHT,
    viewHeight: VIEW_HEIGHT,
  });

  function jump(event: FormEvent) {
    event.preventDefault();
    const line = Number.parseInt(target, 10);
    if (Number.isFinite(line)) scrollTo(line - 1);
  }

  const rows = Array.from({ length: last - first + 1 }, (_, index) => rowAt(first + index));

  return (
    <div>
      <form onSubmit={jump} className={styles.jump}>
        <label htmlFor="jump-line">Go to line</label>
        <input
          id="jump-line"
          inputMode="numeric"
          autoComplete="off"
          placeholder="73205"
          value={target}
          onChange={(event) => setTarget(event.target.value)}
        />
        <button type="submit">Go</button>
        <p className={styles.showing}>
          {rows.length} rows on the page, out of {count.format(ROW_COUNT)}
        </p>
      </form>
      <div
        ref={box}
        role="table"
        aria-label="Program lines"
        aria-rowcount={ROW_COUNT + 1}
        // The box scrolls, so the keyboard has to be able to reach it.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className={styles.rows}
        style={{ height: VIEW_HEIGHT }}
        onScroll={onScroll}
      >
        <div role="rowgroup" className={styles.rowsHead}>
          <div role="row" aria-rowindex={1} className={styles.row}>
            <span role="columnheader">Line</span>
            <span role="columnheader">Program</span>
            <span role="columnheader">Verb</span>
            <span role="columnheader">Field</span>
          </div>
        </div>
        <div role="rowgroup" style={{ height: ROW_COUNT * ROW_HEIGHT }} className={styles.rowsBody}>
          {rows.map((row) => (
            <div
              key={row.line}
              role="row"
              aria-rowindex={row.line + 1}
              className={styles.row}
              data-odd={row.line % 2 === 1}
              style={{ transform: `translateY(${(row.line - 1) * ROW_HEIGHT}px)` }}
            >
              <span role="cell">{row.line}</span>
              <span role="cell">{row.program}</span>
              <span role="cell">{row.verb}</span>
              <span role="cell">{row.field}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
