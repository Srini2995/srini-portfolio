import { BuildNotes } from '@/components/build-notes';
import { cockpitFont } from '@/styles/section-fonts';
import { LogisticsDemo } from './lazy';
import styles from './logistics.module.css';

export function Logistics() {
  return (
    <section
      id="logistics"
      aria-labelledby="logistics-title"
      className={`draw-late ${styles.section} ${cockpitFont.variable}`}
    >
      <div className="wrap">
        <div data-xray="server" data-xray-label="Server: no JavaScript" className={styles.intro}>
          <h2 id="logistics-title" className={styles.title}>
            Plan a shipment, then send it
          </h2>
          <p>
            For more than three years at Nous I worked on Bosch’s Logistics Operating System, from
            early development to its launch in Europe, India and the US. I built login, payments,
            and the screens where a customer takes a fixed set of services or picks their own. This
            is a small version of that last one.
          </p>
        </div>
        <LogisticsDemo />
        <BuildNotes
          notes={[
            {
              title: 'Rules',
              text: 'Some services depend on others. One reducer owns those rules, so the buttons never have to know them, and the rules are tested without drawing anything.',
            },
            {
              title: 'Route',
              text: 'It is an ordered list with a CSS line behind it: across on a wide screen, down on a phone. A screen reader hears the steps in order.',
            },
            {
              title: 'Motion',
              text: 'The parcel moves with a CSS transition. JavaScript only says which stop is next.',
            },
          ]}
        />
      </div>
    </section>
  );
}
