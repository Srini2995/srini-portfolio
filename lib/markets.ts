/** Everything that changes between countries. The offers and names are invented. */

export type Market = 'en-US' | 'en-CA' | 'fr-CA' | 'fr-FR';

interface Offer {
  id: string;
  product: string;
  deal: string;
  code: string;
}

export interface MarketContent {
  button: string;
  currency: string;
  balance: number;
  worth: number;
  words: {
    greeting: string;
    points: string;
    worth: string;
    clip: string;
    clipped: string;
    showCode: string;
    hideCode: string;
    prize: string;
    prizeEnds: string;
    clippedCount: (count: number) => string;
  };
  offers: readonly Offer[];
}

const english = {
  points: 'points',
  clip: 'Clip',
  clipped: 'Clipped',
  showCode: 'Show code',
  hideCode: 'Hide code',
  clippedCount: (count: number) => (count === 1 ? '1 coupon clipped' : `${count} coupons clipped`),
} as const;

const french = {
  points: 'points',
  clip: 'Garder',
  clipped: 'Gardé',
  showCode: 'Voir le code',
  hideCode: 'Masquer',
  clippedCount: (count: number) =>
    count < 2 ? `${count} coupon gardé` : `${count} coupons gardés`,
} as const;

export const markets: Record<Market, MarketContent> = {
  'en-US': {
    button: 'United States',
    currency: 'USD',
    balance: 2450,
    worth: 12.25,
    words: {
      ...english,
      greeting: 'Hi Maya, you have',
      worth: 'worth',
      prize: 'Win a year of groceries',
      prizeEnds: 'Enter by',
    },
    offers: [
      { id: 'laundry', product: 'Laundry pods', deal: '$3 off', code: 'WASH3' },
      { id: 'teeth', product: 'Toothpaste', deal: '$1.50 off', code: 'SMILE15' },
      { id: 'hair', product: 'Shampoo', deal: 'Buy 2, get 1', code: 'RINSE3' },
    ],
  },
  'en-CA': {
    button: 'Canada (English)',
    currency: 'CAD',
    balance: 1800,
    worth: 9,
    words: {
      ...english,
      greeting: 'Hi Maya, you have',
      worth: 'worth',
      prize: 'Win a cottage weekend',
      prizeEnds: 'Enter by',
    },
    offers: [
      { id: 'laundry', product: 'Laundry pods', deal: '3× points', code: 'WASH3X' },
      { id: 'teeth', product: 'Toothpaste', deal: '$2 off', code: 'SMILE2' },
      { id: 'hair', product: 'Shampoo', deal: '2× points', code: 'RINSE2X' },
    ],
  },
  'fr-CA': {
    button: 'Canada (français)',
    currency: 'CAD',
    balance: 1800,
    worth: 9,
    words: {
      ...french,
      greeting: 'Bonjour Maya, vous avez',
      worth: 'd’une valeur de',
      prize: 'Gagnez une fin de semaine au chalet',
      prizeEnds: 'Participez avant le',
    },
    offers: [
      { id: 'laundry', product: 'Capsules à lessive', deal: '3× les points', code: 'WASH3X' },
      { id: 'teeth', product: 'Dentifrice', deal: '2 $ de rabais', code: 'SMILE2' },
      { id: 'hair', product: 'Shampooing', deal: '2× les points', code: 'RINSE2X' },
    ],
  },
  'fr-FR': {
    button: 'France',
    currency: 'EUR',
    balance: 3120,
    worth: 15.6,
    words: {
      ...french,
      greeting: 'Bonjour Maya, vous avez',
      worth: 'soit',
      prize: 'Gagnez un week-end à la mer',
      prizeEnds: 'Jouez avant le',
    },
    offers: [
      { id: 'laundry', product: 'Capsules de lessive', deal: '50 % remboursé', code: 'LINGE50' },
      { id: 'teeth', product: 'Dentifrice', deal: '1 € offert', code: 'SOURIRE1' },
      { id: 'hair', product: 'Shampoing', deal: '2 + 1 gratuit', code: 'RINCE3' },
    ],
  },
};

export const marketIds = Object.keys(markets) as Market[];

const PRIZE_DATE = new Date(Date.UTC(2027, 2, 14));

export function formatMarket(market: Market) {
  const { currency, balance, worth } = markets[market];
  return {
    balance: new Intl.NumberFormat(market).format(balance),
    worth: new Intl.NumberFormat(market, { style: 'currency', currency }).format(worth),
    prizeDate: new Intl.DateTimeFormat(market, { dateStyle: 'long', timeZone: 'UTC' }).format(
      PRIZE_DATE,
    ),
  };
}
