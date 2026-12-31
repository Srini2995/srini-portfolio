'use client';

import Link from 'next/link';
import { startTransition, useOptimistic } from 'react';
import { ProductArt } from '@/components/product-art';
import { inr } from '@/lib/format';
import { updateItem } from '@/lib/store/actions';
import {
  FREE_DELIVERY_FROM,
  MAX_QUANTITY,
  setQuantity,
  summarise,
  type Cart,
} from '@/lib/store/cart';
import styles from '../store.module.css';

/**
 * The new amount shows at once, and the server saves it behind the scenes.
 * If saving fails, React goes back to the cart the server last confirmed.
 */
export function CartView({ cart }: { cart: Cart }) {
  const [shown, change] = useOptimistic(cart, (current: Cart, next: [string, number]) =>
    setQuantity(current, ...next),
  );
  const { lines, count, goods, delivery, total } = summarise(shown);

  function set(slug: string, quantity: number) {
    startTransition(async () => {
      change([slug, quantity]);
      await updateItem(slug, quantity);
    });
  }

  if (count === 0) {
    return (
      <div className={styles.empty}>
        <p>Your cart is empty. The brass filter is a good place to start.</p>
        <Link href="/store" className={styles.primary}>
          See everything
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <ul className={styles.lines}>
        {lines.map(({ product, quantity, total: lineTotal }) => (
          <li key={product.slug} className={styles.line}>
            <div className={styles.lineArt}>
              <ProductArt art={product.art} />
            </div>
            <div>
              <Link href={`/store/${product.slug}`} className={styles.lineName}>
                {product.name}
              </Link>
              <div role="group" aria-label={`Quantity of ${product.name}`} className={styles.steps}>
                <button
                  type="button"
                  aria-label={quantity === 1 ? `Remove ${product.name}` : 'One fewer'}
                  onClick={() => set(product.slug, quantity - 1)}
                >
                  −
                </button>
                <output aria-live="polite">{quantity}</output>
                <button
                  type="button"
                  aria-label="One more"
                  disabled={quantity >= MAX_QUANTITY}
                  onClick={() => set(product.slug, quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <p className={styles.lineTotal}>{inr(lineTotal)}</p>
          </li>
        ))}
      </ul>
      <aside aria-label="Total" className={styles.summary}>
        <dl className={styles.bill}>
          <div>
            <dt>Goods, tax included</dt>
            <dd>{inr(goods)}</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>{delivery === 0 ? 'Free' : inr(delivery)}</dd>
          </div>
          <div className={styles.billTotal}>
            <dt>You pay</dt>
            <dd data-testid="cart-total">{inr(total)}</dd>
          </div>
        </dl>
        {delivery > 0 && <p>Add {inr(FREE_DELIVERY_FROM - goods)} more for free delivery.</p>}
        <Link href="/store/checkout" className={styles.primary}>
          Check out
        </Link>
      </aside>
    </div>
  );
}
