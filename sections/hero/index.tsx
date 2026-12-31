import Link from 'next/link';
import { profile } from '@/content/profile';
import { displayFont } from '@/styles/display-font';
import styles from './hero.module.css';

const bands = [
  { id: 'insurance', name: 'Insurance', years: '2018 to 2020', tone: styles.insurance },
  { id: 'rewards', name: 'Rewards', years: '2020 to 2021', tone: styles.rewards },
  { id: 'logistics', name: 'Logistics', years: '2021 to 2024', tone: styles.logistics },
  { id: 'lineage', name: 'Data lineage', years: '2025 to now', tone: styles.lineage },
] as const;

export function Hero() {
  return (
    <section
      className={`${styles.hero} ${displayFont.variable}`}
      data-xray="server"
      data-xray-label="Server: no JavaScript"
    >
      <div className={`wrap ${styles.intro}`}>
        <h1 className={styles.title}>
          I’m Srini, a senior frontend engineer. Here are nine years of work you can use.
        </h1>
        <div className={styles.side}>
          <p>
            Every industry I’ve built for is a small working product on this page. Pick one, or just
            keep scrolling.
          </p>
          <p className={styles.actions}>
            <a className={styles.primary} href={`mailto:${profile.email}`}>
              Email me
            </a>
            <Link className={styles.secondary} href="/resume">
              Read my resume
            </Link>
          </p>
        </div>
      </div>
      <nav aria-label="Industries I have worked in" className={styles.bands}>
        {bands.map((band) => (
          <a key={band.id} href={`#${band.id}`} className={`${styles.band} ${band.tone}`}>
            <span className={`wrap ${styles.bandInner}`}>
              <span className={styles.name}>{band.name}</span>
              <span className={styles.years}>{band.years}</span>
            </span>
          </a>
        ))}
      </nav>
    </section>
  );
}
