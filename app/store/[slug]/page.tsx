import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { connection } from 'next/server';
import { Suspense, ViewTransition } from 'react';
import { JsonLd } from '@/components/json-ld';
import { ProductArt } from '@/components/product-art';
import { dayInIndia, inr } from '@/lib/format';
import { pageMetadata, siteUrl } from '@/lib/site';
import { deliveryFor } from '@/lib/store/cart';
import { arrivalDate, SLOWEST_DAYS } from '@/lib/store/delivery';
import { findProduct, products } from '@/lib/store/products';
import styles from '../store.module.css';
import { AddToCart } from './add-to-cart';

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/store/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return { title: 'Product not found' };
  return pageMetadata({
    title: `${product.name}, ${inr(product.price)}`,
    description: `Demo shop: ${product.long}`,
    path: `/store/${slug}`,
    image: '/store/opengraph-image',
  });
}

/** Changes per visit, so it streams in after the rest of the page. */
async function Arrival() {
  await connection();
  return <b>{dayInIndia(arrivalDate(new Date(), SLOWEST_DAYS))}</b>;
}

export default async function ProductPage({ params }: PageProps<'/store/[slug]'>) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const delivery = deliveryFor(product.price);

  return (
    <div className="wrap pb-24">
      {/* No Product markup here: search engines shouldn't list goods that don't exist. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Shop', item: `${siteUrl}/store` },
            { '@type': 'ListItem', position: 2, name: product.name },
          ],
        }}
      />
      <nav aria-label="Breadcrumb" className={styles.crumbs}>
        <ol>
          <li>
            <Link href="/store">Shop</Link>
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>
      <div className={styles.product}>
        <ViewTransition name={`art-${product.slug}`}>
          <div className={styles.productArt}>
            <ProductArt art={product.art} title={product.name} />
          </div>
        </ViewTransition>
        <div className={styles.productText}>
          <h1>{product.name}</h1>
          <p className={styles.productLong}>{product.long}</p>
          <dl className={styles.bill}>
            <div>
              <dt>Price, tax included</dt>
              <dd>{inr(product.price)}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{delivery === 0 ? 'Free' : inr(delivery)}</dd>
            </div>
            <div className={styles.billTotal}>
              <dt>You pay</dt>
              <dd>{inr(product.price + delivery)}</dd>
            </div>
          </dl>
          <p className="min-h-[1.6em]">
            Anywhere in India by{' '}
            <Suspense fallback={`${SLOWEST_DAYS} days from now`}>
              <Arrival />
            </Suspense>
            , often sooner.
          </p>
          <AddToCart slug={product.slug} name={product.name} />
          <ul className={styles.facts}>
            {product.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
