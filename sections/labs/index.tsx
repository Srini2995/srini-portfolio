import Link from 'next/link';
import { ProductArt } from '@/components/product-art';
import { inr } from '@/lib/format';
import { clock, openingPayments } from '@/lib/payments';
import { products } from '@/lib/store/products';
import { editorialFont, legibleFont } from '@/styles/section-fonts';
import styles from './labs.module.css';

const shown = products.filter((product) =>
  ['brass-filter', 'davara-set', 'peaberry'].includes(product.slug),
);

export function Labs() {
  return (
    <section
      aria-labelledby="labs-title"
      className={`draw-late ${styles.section} ${editorialFont.variable} ${legibleFont.variable}`}
      data-xray="server"
      data-xray-label="Server: no JavaScript"
    >
      <div className="wrap">
        <div className={styles.intro}>
          <h2 id="labs-title" className={styles.title}>
            Three more industries, a full app each
          </h2>
          <p>
            These aren’t client work. I made them to show how I’d handle a shop, a payments desk and
            a clinic, which all have different rules.
          </p>
        </div>
        <div className={styles.grid}>
          <article className={styles.store}>
            <div className={styles.shelf}>
              {shown.map((product) => (
                <ProductArt key={product.slug} art={product.art} />
              ))}
            </div>
            <div className={styles.storeText}>
              <h3>Second Tumbler, a coffee shop</h3>
              <p>
                Browse, add to cart and check out with four typed fields. The full price is there
                from the start.
              </p>
              <p className={styles.links}>
                <Link href="/store" className={styles.storeButton}>
                  Go shopping
                </Link>
                <Link href="/store/race" className={styles.storeButton}>
                  Race two checkouts
                </Link>
              </p>
            </div>
          </article>

          <article className={styles.payments}>
            <h3>
              <Link href="/payments">Settle, a payments desk</Link>
            </h3>
            <p>Live transactions, quick filters, and a retry for the ones that failed.</p>
            <ul aria-hidden="true">
              {openingPayments(4).map((payment) => (
                <li key={payment.id} data-status={payment.status}>
                  <span>{clock(payment.at)}</span>
                  <span>{payment.customer}</span>
                  <span>{inr(payment.amount)}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className={styles.health}>
            <h3>
              <Link href="/health">Book a clinic visit</Link>
            </h3>
            <p>Large text, strong contrast, and no mouse needed.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
