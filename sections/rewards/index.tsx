import { BuildNotes } from '@/components/build-notes';
import { stickerFont } from '@/styles/section-fonts';
import { RewardsDemo } from './lazy';
import styles from './rewards.module.css';

export function Rewards() {
  return (
    <section
      id="rewards"
      aria-labelledby="rewards-title"
      className={`draw-late ${styles.section} ${stickerFont.variable}`}
    >
      <div className="wrap">
        <div className={styles.intro} data-xray="server" data-xray-label="Server: no JavaScript">
          <h2 id="rewards-title" className={styles.title}>
            One rewards site, three countries
          </h2>
          <p>
            P&amp;G’s rewards website had coupons, loyalty points, surveys and sweepstakes. I built
            screens for it first at Macropace and then at Mindtree, and localised it for the US,
            Canada and France. Pick a country: the words change, and so do the money, the dates and
            the offers.
          </p>
        </div>
        <RewardsDemo />
        <BuildNotes
          notes={[
            {
              title: 'Money and dates',
              text: 'The browser’s own Intl formatters write every price, number and date, so there is no translation library to download.',
            },
            {
              title: 'Language',
              text: 'Each version sets its lang attribute, so a screen reader switches to a French voice for French text.',
            },
            {
              title: 'Content',
              text: 'Everything that differs between countries is in one typed file. Adding a country is a content change, and TypeScript points out any missing word.',
            },
          ]}
        />
      </div>
    </section>
  );
}
