import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { Suspense } from 'react';
import { inr } from '@/lib/format';
import { pageMetadata } from '@/lib/site';
import { CART_COOKIE, parseCart, summarise } from '@/lib/store/cart';
import styles from '../store.module.css';
import { CheckoutForm } from './checkout-form';

export const metadata: Metadata = pageMetadata({
  title: 'Checkout',
  description: 'A one-page guest checkout from Second Tumbler, a demo shop.',
  path: '/store/checkout',
  index: false,
});

async function Checkout() {
  const cart = summarise(parseCart((await cookies()).get(CART_COOKIE)?.value));

  if (cart.count === 0) {
    return (
      <div className={styles.empty}>
        <p>There is nothing to check out yet.</p>
        <Link href="/store" className={styles.primary}>
          See everything
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <CheckoutForm total={cart.total} />
      <aside aria-label="Your order" className={styles.summary}>
        <h2 className={styles.summaryTitle}>Your order</h2>
        <dl className={styles.bill}>
          {cart.lines.map(({ product, quantity, total }) => (
            <div key={product.slug}>
              <dt>
                {product.name}
                {quantity > 1 && ` × ${quantity}`}
              </dt>
              <dd>{inr(total)}</dd>
            </div>
          ))}
          <div>
            <dt>Delivery</dt>
            <dd>{cart.delivery === 0 ? 'Free' : inr(cart.delivery)}</dd>
          </div>
          <div className={styles.billTotal}>
            <dt>You pay</dt>
            <dd>{inr(cart.total)}</dd>
          </div>
        </dl>
        <p>This is the same total you saw in the cart.</p>
      </aside>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="wrap pb-24">
      <h1 className={styles.pageTitle}>Checkout</h1>
      <Suspense fallback={<div className="min-h-[40rem]" />}>
        <Checkout />
      </Suspense>
    </div>
  );
}
