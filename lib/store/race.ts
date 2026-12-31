import { DELIVERY_FEE } from './cart';

export interface RaceField {
  id: string;
  label: string;
  /** Typed for the visitor after one key press. */
  sample: string;
}

export interface RaceScreen {
  title: string;
  fields: readonly RaceField[];
  button: string;
  /** Added to the price when this screen opens, as many shops do. */
  extra?: { label: string; amount: number };
}

export const RACE_PRICE = 450;

const field = (id: string, label: string, sample: string): RaceField => ({ id, label, sample });

export const longCheckout: readonly RaceScreen[] = [
  {
    title: 'Create an account',
    button: 'Create account',
    fields: [
      field('first', 'First name', 'Asha'),
      field('last', 'Last name', 'Rao'),
      field('email', 'Email', 'asha@example.com'),
      field('email2', 'Email again', 'asha@example.com'),
      field('birthday', 'Date of birth', '12 May 1994'),
    ],
  },
  {
    title: 'Delivery address',
    button: 'Save address',
    fields: [
      field('phone', 'Phone number', '98450 00000'),
      field('flat', 'Flat or house number', '14'),
      field('street', 'Street', '3rd Cross'),
      field('area', 'Area', 'Malleshwaram'),
      field('landmark', 'Landmark', 'Near the park'),
      field('city', 'City', 'Bengaluru'),
      field('state', 'State', 'Karnataka'),
      field('pin', 'PIN code', '560003'),
    ],
  },
  {
    title: 'Billing details',
    button: 'Continue',
    extra: { label: 'Delivery', amount: DELIVERY_FEE },
    fields: [
      field('billname', 'Name on the bill', 'Asha Rao'),
      field('billaddr', 'Billing address', 'Same as delivery'),
    ],
  },
  {
    title: 'Review your order',
    button: 'Place order',
    extra: { label: 'Handling fee', amount: 35 },
    fields: [],
  },
];

export const shortCheckout: readonly RaceScreen[] = [
  {
    title: 'Checkout',
    button: 'Place order',
    fields: [
      field('name', 'Full name', 'Asha Rao'),
      field('mobile', 'Mobile number', '98450 00000'),
      field('pin', 'PIN code', '560003'),
      field('address', 'House number, street and area', '14, 3rd Cross, Malleshwaram'),
    ],
  },
];

export const fieldCount = (screens: readonly RaceScreen[]) =>
  screens.reduce((sum, screen) => sum + screen.fields.length, 0);

/** The price a shopper sees once a given screen is open. */
export function priceAt(screens: readonly RaceScreen[], index: number, start: number): number {
  return screens
    .slice(0, index + 1)
    .reduce((price, screen) => price + (screen.extra?.amount ?? 0), start);
}
