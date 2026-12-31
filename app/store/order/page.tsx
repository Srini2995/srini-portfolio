import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { Suspense } from 'react';
import { dayInIndia, inr } from '@/lib/format';
import { pageMetadata } from '@/lib/site';
import { paymentMethods } from '@/lib/store/checkout-fields';
import { arrivalDate } from '@/lib/store/delivery';
import { ORDER_COOKIE, parseOrder } from '@/lib/store/order';
import styles from '../store.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Order placed',
  description: 'The receipt of a pretend order from Second Tumbler, a demo shop.',
  path: '/store/order',
  index: false,
});

async function Receipt() {
  const order = parseOrder((await cookies()).get(ORDER_COOKIE)?.value);

  if (!order) {
    return (
      <div className={styles.empty}>
        <h1 className={styles.pageTitle}>No recent order</h1>
        <p>Receipts disappear after ten minutes, because this shop stores nothing.</p>
        <Link href="/store" className={styles.primary}>
          Back to the shop
        </Link>
      </div>
    );
  }

  const method = paymentMethods.find((entry) => entry.id === order.payment);

  return (
    <div className={styles.receipt}>
      <h1 className={styles.pageTitle}>Order placed</h1>
      <p>
        It would arrive by <b>{dayInIndia(arrivalDate(new Date(order.placedAt), order.days))}</b>,
        if this were a real shop.
      </p>
      <dl className={styles.bill}>
        <div>
          <dt>Order number</dt>
          <dd>{order.number}</dd>
        </div>
        <div>
          <dt>Items</dt>
          <dd>{order.count}</dd>
        </div>
        <div>
          <dt>Paying with</dt>
          <dd>{method?.label}</dd>
        </div>
        <div className={styles.billTotal}>
          <dt>Total</dt>
          <dd>{inr(order.total)}</dd>
        </div>
      </dl>
      <p>
        A real shop would offer to save your details now, after the order. Most ask before it, and
        that is where shoppers leave.
      </p>
      <p className={styles.addRow}>
        <Link href="/store/race" className={styles.primary}>
          Race this against a long checkout
        </Link>
        <Link href="/store" className={styles.secondary}>
          Back to the shop
        </Link>
      </p>
    </div>
  );
}

export default function OrderPage() {
  return (
    <div className="wrap pb-24">
      <Suspense fallback={<div className="min-h-96" />}>
        <Receipt />
      </Suspense>
    </div>
  );
}
