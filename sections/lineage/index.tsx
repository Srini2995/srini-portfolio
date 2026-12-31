import { BuildNotes } from '@/components/build-notes';
import { terminalFont } from '@/styles/section-fonts';
import { LineageDemo, RowsDemo } from './lazy';
import styles from './lineage.module.css';

export function Lineage() {
  return (
    <section
      id="lineage"
      aria-labelledby="lineage-title"
      className={`draw-late ${styles.section} ${terminalFont.variable}`}
    >
      <div className="wrap">
        <div data-xray="server" data-xray-label="Server: no JavaScript" className={styles.intro}>
          <h2 id="lineage-title" className={styles.title}>
            Where did this number come from?
          </h2>
          <p>
            Many banks and insurers still run on mainframe programs written decades ago. At
            Zengines, through Nous, I built most of the interface for tracing data through them. The
            visual version began as a hackathon project, won the Wow Factor award and was later
            deployed.
          </p>
          <p>Pick any field in this small payroll program and follow it back to its source.</p>
        </div>
        <LineageDemo />

        <div className={styles.rowsIntro}>
          <h3>Then do it at full size</h3>
          <p>
            Real programs run to thousands of lines. This table has 100,000 rows, and only the ones
            you can see exist on the page.
          </p>
        </div>
        <RowsDemo />

        <BuildNotes
          notes={[
            {
              title: 'Tracing',
              text: 'A breadth-first walk backwards over the list of moves. It is a plain function with its own tests, and the graph only draws the answer.',
            },
            {
              title: 'Graph',
              text: 'React Flow, the largest library on this site. It loads only when you get near this section, so nobody pays for it on the first screen.',
            },
            {
              title: 'Table',
              text: 'A virtual list written by hand. Each row is worked out from its number when it scrolls into view, and screen readers are told the real row count.',
            },
          ]}
        />
      </div>
    </section>
  );
}
