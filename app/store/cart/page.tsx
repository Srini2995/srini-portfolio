import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Suspense } from 'react';
import { pageMetadata } from '@/lib/site';
import { CART_COOKIE, parseCart } from '@/lib/store/cart';
import styles from '../store.module.css';
import { CartView } from './cart-view';

export const metadata: Metadata = pageMetadata({
  title: 'Your cart',
  description: 'The cart of Second Tumbler, a demo shop.',
  path: '/store/cart',
  index: false,
});

async function SavedCart() {
  const cart = parseCart((await cookies()).get(CART_COOKIE)?.value);
  return <CartView cart={cart} />;
}

export default function CartPage() {
  return (
    <div className="wrap pb-24">
      <h1 className={styles.pageTitle}>Your cart</h1>
      <Suspense fallback={<div className="min-h-96" />}>
        <SavedCart />
      </Suspense>
    </div>
  );
}
