'use client';

import { useState } from 'react';
import { useDemoCommands } from '@/lib/assistant/bridge';
import { formatMarket, marketIds, markets, type Market } from '@/lib/markets';
import styles from './rewards.module.css';

const tones = [styles.red, styles.teal, styles.violet];

function toggled(set: ReadonlySet<string>, id: string): Set<string> {
  const next = new Set(set);
  if (!next.delete(id)) next.add(id);
  return next;
}

export default function RewardsApp() {
  const [market, setMarket] = useState<Market>('en-US');
  const [clipped, setClipped] = useState<ReadonlySet<string>>(new Set());
  const [flipped, setFlipped] = useState<ReadonlySet<string>>(new Set());

  const { words, offers } = markets[market];
  const { balance, worth, prizeDate } = formatMarket(market);

  function choose(next: Market) {
    setMarket(next);
    setClipped(new Set());
    setFlipped(new Set());
  }

  useDemoCommands('rewards', (command) => choose(command.market));

  return (
    <div>
      <div role="group" aria-label="Country and language" className={styles.markets}>
        {marketIds.map((id) => (
          <button
            key={id}
            type="button"
            lang={id}
            aria-pressed={market === id}
            className={styles.market}
            onClick={() => choose(id)}
          >
            {markets[id].button}
          </button>
        ))}
      </div>

      <div lang={market} className={styles.app}>
        <div className={styles.points}>
          <p>{words.greeting}</p>
          <p key={market} className={styles.balance}>
            {balance}
          </p>
          <p>
            {words.points}, {words.worth} <b>{worth}</b>
          </p>
        </div>

        <ul className={styles.offers}>
          {offers.map((offer, index) => {
            const isFlipped = flipped.has(offer.id);
            const isClipped = clipped.has(offer.id);
            return (
              <li key={offer.id} className={`${styles.offer} ${tones[index % tones.length]}`}>
                <div className={styles.flip} data-flipped={isFlipped}>
                  <div className={styles.front} aria-hidden={isFlipped}>
                    <span className={styles.deal}>{offer.deal}</span>
                    <span>{offer.product}</span>
                  </div>
                  <div className={styles.back} aria-hidden={!isFlipped}>
                    <span className={styles.code}>{offer.code}</span>
                    <span>{offer.product}</span>
                  </div>
                </div>
                <div className={styles.buttons}>
                  <button
                    type="button"
                    aria-label={`${isFlipped ? words.hideCode : words.showCode}, ${offer.product}`}
                    onClick={() => setFlipped((set) => toggled(set, offer.id))}
                  >
                    {isFlipped ? words.hideCode : words.showCode}
                  </button>
                  <button
                    type="button"
                    aria-pressed={isClipped}
                    aria-label={`${isClipped ? words.clipped : words.clip}, ${offer.product}`}
                    onClick={() => setClipped((set) => toggled(set, offer.id))}
                  >
                    {isClipped ? words.clipped : words.clip}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div className={styles.prize}>
          <p className={styles.prizeTitle}>{words.prize}</p>
          <p>{words.prizeEnds}</p>
          <p>
            <b>{prizeDate}</b>
          </p>
          <p role="status" className={styles.count}>
            {words.clippedCount(clipped.size)}
          </p>
        </div>
      </div>
    </div>
  );
}
