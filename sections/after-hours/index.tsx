import { sideProjects } from '@/content/profile';
import { terminalFont } from '@/styles/section-fonts';
import styles from './after-hours.module.css';

const tones = [styles.a, styles.b, styles.c, styles.d, styles.e];

export function AfterHours() {
  return (
    <section
      aria-labelledby="after-hours-title"
      className={`draw-late ${styles.section} ${terminalFont.variable}`}
      data-xray="server"
      data-xray-label="Server: no JavaScript"
    >
      <div className="wrap">
        <h2 id="after-hours-title" className={styles.title}>
          What I build after hours
        </h2>
        <p className="mt-4 max-w-xl">
          A PDF editor, a game, two apps about the stock market and a website for a bakery. The code
          is private, but I’m happy to walk you through any of it.
        </p>
        <ul className={styles.shelf}>
          {sideProjects.map((project, index) => (
            <li key={project.name} className={`${styles.cartridge} ${tones[index % tones.length]}`}>
              <div className={styles.sticker}>
                <h3>{project.name}</h3>
                <p className={styles.kind}>{project.kind}</p>
              </div>
              <p>{project.what}</p>
              <p className={styles.made}>{project.made}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
