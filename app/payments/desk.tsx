'use client';

import { useDeferredValue, useEffect, useState } from 'react';
import { inr } from '@/lib/format';
import {
  clock,
  filterPayments,
  paymentAt,
  totals,
  type Payment,
  type Status,
  type StatusFilter,
} from '@/lib/payments';
import styles from './payments.module.css';

const filters: readonly { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'paid', label: 'Paid' },
  { id: 'pending', label: 'Pending' },
  { id: 'failed', label: 'Failed' },
];
const statusNames: Record<Status, string> = { paid: 'Paid', pending: 'Pending', failed: 'Failed' };

const ARRIVES_EVERY_MS = 1800;
const KEEP = 200;

function addNext(list: Payment[]): Payment[] {
  const newest = list[0];
  return newest ? [paymentAt(newest.id + 1), ...list].slice(0, KEEP) : list;
}

export function Desk({ opening }: { opening: Payment[] }) {
  const [list, setList] = useState(opening);
  const [status, setStatus] = useState<StatusFilter>('all');
  const [search, setSearch] = useState('');
  const [live, setLive] = useState(true);
  const [note, setNote] = useState('');
  const quickSearch = useDeferredValue(search);

  useEffect(() => {
    if (!live) return;
    const timer = setInterval(() => {
      if (!document.hidden) setList(addNext);
    }, ARRIVES_EVERY_MS);
    return () => clearInterval(timer);
  }, [live]);

  const shown = filterPayments(list, status, quickSearch);
  const { settled, failed, rate } = totals(list);

  function retry(payment: Payment) {
    setList((old) =>
      old.map((entry) => {
        if (entry.id !== payment.id) return entry;
        const { reason: _reason, ...rest } = entry;
        return { ...rest, status: 'paid' as const };
      }),
    );
    setNote(`Payment ${payment.id} from ${payment.customer} went through.`);
  }

  return (
    <div className={styles.desk}>
      <dl className={styles.totals}>
        <div>
          <dt>Settled</dt>
          <dd>{inr(settled)}</dd>
        </div>
        <div>
          <dt>Going through</dt>
          <dd>{rate.toFixed(1)}%</dd>
        </div>
        <div>
          <dt>Failed</dt>
          <dd>{failed}</dd>
        </div>
      </dl>

      <div className={styles.tools}>
        <div role="group" aria-label="Status" className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={status === filter.id}
              onClick={() => setStatus(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <span>Find</span>
          <input
            type="search"
            placeholder="Name, method or number"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <button type="button" className={styles.pause} onClick={() => setLive((on) => !on)}>
          {live ? 'Pause' : 'Resume'}
        </button>
      </div>

      <p role="status" className={styles.note}>
        {note}
      </p>

      {/* The box scrolls, so the keyboard has to be able to reach it. */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <section className={styles.scroll} tabIndex={0} aria-label="Payments">
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">Number</th>
              <th scope="col">Customer</th>
              <th scope="col">Method</th>
              <th scope="col" className={styles.right}>
                Amount
              </th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((payment) => (
              <tr key={payment.id} data-status={payment.status}>
                <td>{clock(payment.at)}</td>
                <td>{payment.id}</td>
                <td>{payment.customer}</td>
                <td>{payment.method}</td>
                <td className={styles.right}>{inr(payment.amount)}</td>
                <td>
                  <span className={styles.status}>{statusNames[payment.status]}</span>
                  {payment.status === 'failed' && (
                    <>
                      <span className={styles.reason}>{payment.reason}</span>
                      <button
                        type="button"
                        className={styles.retry}
                        aria-label={`Retry payment ${payment.id}`}
                        onClick={() => retry(payment)}
                      >
                        Retry
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && (
          <p className={styles.none}>Nothing matches. Clear the search or pick another status.</p>
        )}
      </section>
    </div>
  );
}
