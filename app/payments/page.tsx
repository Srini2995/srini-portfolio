import type { Metadata } from 'next';
import { BuildNotes } from '@/components/build-notes';
import { openingPayments } from '@/lib/payments';
import { pageMetadata } from '@/lib/site';
import { Desk } from './desk';
import styles from './payments.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Settle, a live payments desk',
  description:
    'A fintech dashboard demo in React and Next.js: live transactions, instant search and filters, and a retry for failed payments. All data is invented.',
  path: '/payments',
  image: '/payments/opengraph-image',
});

export default function PaymentsPage() {
  return (
    <div className={styles.page}>
      <div className="wrap py-10">
        <h1 className={styles.title}>Settle</h1>
        <p className="mt-2 max-w-2xl">
          A desk for the people who watch money move. New payments arrive while you look, and every
          name and amount is invented.
        </p>
        <Desk opening={openingPayments(60)} />
        <BuildNotes
          notes={[
            {
              title: 'Typing stays smooth',
              text: 'Search uses a deferred value. React draws your letter first and filters the table right after.',
            },
            {
              title: 'Live, but calm',
              text: 'New rows are announced as a summary, not one by one, and the pause button stops everything. The feed also stops when the tab is hidden.',
            },
            {
              title: 'Status',
              text: 'It is always written in words. Colour only backs it up.',
            },
          ]}
        />
      </div>
    </div>
  );
}
