import { awards } from '@/content/profile';
import styles from './recognition.module.css';

export function Recognition() {
  return (
    <section
      aria-labelledby="recognition-title"
      className={`draw-late ${styles.section}`}
      data-xray="server"
      data-xray-label="Server: no JavaScript"
    >
      <div className="wrap">
        <h2 id="recognition-title" className={styles.title}>
          Tickets I kept
        </h2>
        <ul className={styles.board}>
          {awards.map((award) => (
            <li key={`${award.title}-${award.by}`} className={styles.ticket}>
              <div className={styles.main}>
                <h3>{award.title}</h3>
                <p>{award.story}</p>
              </div>
              <p className={styles.stub}>
                <b>{award.by}</b>
                <span>{award.when}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
