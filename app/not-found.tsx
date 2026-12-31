import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="bg-bloom min-h-[70vh] py-20">
      <div className="wrap">
        <h1 className="max-w-3xl text-5xl font-extrabold tracking-tight">
          There’s no page at this address
        </h1>
        <p className="mt-6 text-lg">
          The link may be old. Go to the{' '}
          <Link className="font-semibold underline underline-offset-4" href="/">
            home page
          </Link>{' '}
          or open the{' '}
          <Link className="font-semibold underline underline-offset-4" href="/store">
            demo shop
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
