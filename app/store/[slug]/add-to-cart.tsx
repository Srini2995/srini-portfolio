'use client';

import Link from 'next/link';
import { useState } from 'react';
import { addItem } from '@/lib/store/actions';
import styles from '../store.module.css';

export function AddToCart({ slug, name }: { slug: string; name: string }) {
  const [added, setAdded] = useState(0);

  return (
    <form action={addItem.bind(null, slug)} onSubmit={() => setAdded((count) => count + 1)}>
      <div className={styles.addRow}>
        <button type="submit" className={styles.primary}>
          Add to cart
        </button>
        {added > 0 && (
          <Link href="/store/cart" className={styles.secondary}>
            Go to cart
          </Link>
        )}
      </div>
      <p role="status" className={styles.added}>
        {added > 0 && (added === 1 ? `${name} added.` : `${name} added ${added} times.`)}
      </p>
    </form>
  );
}
