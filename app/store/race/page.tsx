import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import styles from '../store.module.css';
import { Race } from './race';

export const metadata: Metadata = pageMetadata({
  title: 'Checkout race: long checkout against short',
  description:
    'Buy the same coffee tin twice, once through a typical long checkout and once through a one-page guest checkout, and see how much time the short one saves you.',
  path: '/store/race',
  image: '/store/opengraph-image',
});

export default function RacePage() {
  return (
    <div className="wrap pb-24">
      <div className={styles.cover}>
        <h1 className={styles.coverTitle}>Buy the same tin twice</h1>
        <p>
          Once through a long checkout with every bad habit I’ve seen, and once through mine. The
          clock starts when you press start.
        </p>
      </div>
      <Race />
    </div>
  );
}
