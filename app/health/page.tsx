import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { BuildNotes } from '@/components/build-notes';
import { pageMetadata } from '@/lib/site';
import { clinicFont } from '@/styles/clinic-font';
import { Booking } from './booking';
import styles from './health.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Book a clinic visit, an accessible demo',
  description:
    'A healthcare booking demo built for accessibility first: a date picker that works fully by keyboard, large legible text and strong contrast.',
  path: '/health',
  image: '/health/opengraph-image',
});

const indianDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' });

async function BookingForToday() {
  await connection();
  return <Booking today={indianDay.format(new Date())} />;
}

export default function HealthPage() {
  return (
    <div className={`${styles.page} ${clinicFont.variable}`}>
      <div className="wrap py-12">
        <h1 className={styles.title}>Book a clinic visit</h1>
        <p className={styles.lead}>
          This is a demo, so no clinic will see your booking. Try it with the mouse unplugged.
        </p>
        <Suspense fallback={<div className="min-h-[56rem]" />}>
          <BookingForToday />
        </Suspense>
        <BuildNotes
          notes={[
            {
              title: 'Date picker',
              text: 'Built to the WAI-ARIA grid pattern. Arrow keys move by day and week, Page Up and Page Down by month, Home and End to the ends of the week.',
            },
            {
              title: 'Closed days',
              text: 'You can still land on them and hear why they are closed. They just can’t be picked.',
            },
            {
              title: 'Typeface',
              text: 'Atkinson Hyperlegible, drawn by the Braille Institute so that similar letters are hard to mix up.',
            },
            {
              title: 'Motion',
              text: 'There is none on this page. Here it would only get in the way.',
            },
          ]}
        />
      </div>
    </div>
  );
}
