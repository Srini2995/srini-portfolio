import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense, ViewTransition } from 'react';
import { BuildNotes } from '@/components/build-notes';
import { ProductArt } from '@/components/product-art';
import { inr } from '@/lib/format';
import { pageMetadata } from '@/lib/site';
import { FREE_DELIVERY_FROM } from '@/lib/store/cart';
import { listProducts, productTypes } from '@/lib/store/products';
import styles from './store.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Second Tumbler, a fast demo shop',
  description:
    'A working ecommerce demo in Next.js: server-rendered products, an instant cart, and a one-page guest checkout that shows the full price from the start.',
  path: '/store',
  image: '/store/opengraph-image',
});

interface Filters {
  type?: string | undefined;
  sort?: string | undefined;
}

const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

function hrefFor({ type, sort }: Filters) {
  const query = new URLSearchParams();
  if (type) query.set('type', type);
  if (sort) query.set('sort', sort);
  return query.size > 0 ? (`/store?${query}` as const) : ('/store' as const);
}

function Listing({ type, sort }: Filters) {
  const list = listProducts(type, sort);
  return (
    <>
      <nav aria-label="Filter products" className={styles.filters}>
        <Link href={hrefFor({ sort })} aria-current={type ? undefined : 'true'} scroll={false}>
          Everything
        </Link>
        {productTypes.map((entry) => (
          <Link
            key={entry.id}
            href={hrefFor({ type: entry.id, sort })}
            aria-current={type === entry.id ? 'true' : undefined}
            scroll={false}
          >
            {entry.label}
          </Link>
        ))}
        <Link
          href={hrefFor({ type, sort: sort === 'price' ? undefined : 'price' })}
          aria-current={sort === 'price' ? 'true' : undefined}
          className={styles.sort}
          scroll={false}
        >
          Cheapest first
        </Link>
      </nav>
      <ul className={styles.products}>
        {list.map((product) => (
          <li key={product.slug} className={styles.card}>
            <Link href={`/store/${product.slug}`}>
              <ViewTransition name={`art-${product.slug}`}>
                <div className={styles.cardArt}>
                  <ProductArt art={product.art} />
                </div>
              </ViewTransition>
              <span className={styles.cardName}>{product.name}</span>
              <span className={styles.cardShort}>{product.short}</span>
              <span className={styles.cardPrice}>{inr(product.price)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

async function FilteredListing({
  searchParams,
}: {
  searchParams: PageProps<'/store'>['searchParams'];
}) {
  const query = await searchParams;
  return <Listing type={one(query.type)} sort={one(query.sort)} />;
}

export default function StorePage({ searchParams }: PageProps<'/store'>) {
  return (
    <div className="wrap pb-24">
      <div className={styles.cover}>
        <h1 className={styles.coverTitle}>Coffee is better poured from a height</h1>
        <p>
          Filters, tumblers and freshly ground coffee. Tax is always included, and delivery is free
          from {inr(FREE_DELIVERY_FROM)}.
        </p>
      </div>
      <Suspense fallback={<Listing />}>
        <FilteredListing searchParams={searchParams} />
      </Suspense>
      <BuildNotes
        notes={[
          {
            title: 'First view',
            text: 'The full product list is built ahead of time, so it arrives as plain HTML. Only a filtered view is worked out per visit.',
          },
          {
            title: 'Filters',
            text: 'They are links, and they live in the address. You can share a filtered page, and it works before any JavaScript loads.',
          },
          {
            title: 'Pictures',
            text: 'Each one is a small SVG drawn in code. Open a product and its picture travels to the next page.',
          },
        ]}
      />
    </div>
  );
}
