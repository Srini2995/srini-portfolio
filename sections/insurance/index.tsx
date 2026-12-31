import { BuildNotes } from '@/components/build-notes';
import styles from './insurance.module.css';
import { InsuranceDemo } from './lazy';

export function Insurance() {
  return (
    <section
      id="insurance"
      aria-labelledby="insurance-title"
      className={`draw-late ${styles.section}`}
    >
      <div className={`wrap ${styles.grid}`}>
        <div data-xray="server" data-xray-label="Server: no JavaScript">
          <h2 id="insurance-title" className={styles.title}>
            Move an old form to React by dragging
          </h2>
          <p className="mt-5">
            My first job was at Infosys, on a website rebuild for a Swedish insurer. I began with
            small fixes and ended up migrating whole pages from HTML and JavaScript to React, mostly
            for animal insurance.
          </p>
          <p className="mt-4">
            This is that job in one gesture. The grey side is the old page and the green side is the
            new one. Both show the same quote.
          </p>
        </div>
        <InsuranceDemo />
      </div>
      <div className="wrap">
        <BuildNotes
          notes={[
            {
              title: 'One state, two looks',
              text: 'Both forms are drawn from the same React state, one on top of the other. Dragging only changes one CSS value: how much of the new form is cut away.',
            },
            {
              title: 'Keyboard',
              text: 'The handle is a real slider. Arrow keys, Home and End move it, and screen readers hear how much has been migrated.',
            },
            {
              title: 'Old side',
              text: 'It is hidden from assistive technology and can’t take focus, so nobody meets the same form twice.',
            },
          ]}
        />
      </div>
    </section>
  );
}
