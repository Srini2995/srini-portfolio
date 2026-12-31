import { cookies } from 'next/headers';
import Link from 'next/link';
import { Suspense, type ReactNode } from 'react';
import { CART_COOKIE, parseCart, summarise } from '@/lib/store/cart';
import { shopFont } from '@/styles/shop-font';
import styles from './store.module.css';

async function CartCount() {
  const { count } = summarise(parseCart((await cookies()).get(CART_COOKIE)?.value));
  return <>{count}</>;
}

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${styles.shop} ${shopFont.variable}`}>
      <p className={styles.notice}>
        This is a demo shop. Nothing is for sale, and what you type is never stored.
      </p>
      <div className={`wrap ${styles.bar}`}>
        <Link href="/store" className={styles.brand}>
          Second Tumbler
        </Link>
        <nav aria-label="Shop" className={styles.shopNav}>
          <Link href="/store/race">Checkout race</Link>
          <Link href="/store/cart">
            Cart (
            <Suspense fallback="0">
              <CartCount />
            </Suspense>
            )
          </Link>
        </nav>
      </div>
      {children}
    </div>
  );
}
