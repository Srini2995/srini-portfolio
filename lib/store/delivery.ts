export interface Place {
  city: string;
  state: string;
  days: number;
}

/** First three digits of a PIN code to its city. A short list is enough for a demo. */
const CITIES: Record<string, Place> = {
  '110': { city: 'New Delhi', state: 'Delhi', days: 4 },
  '122': { city: 'Gurugram', state: 'Haryana', days: 4 },
  '201': { city: 'Noida', state: 'Uttar Pradesh', days: 4 },
  '302': { city: 'Jaipur', state: 'Rajasthan', days: 4 },
  '380': { city: 'Ahmedabad', state: 'Gujarat', days: 4 },
  '400': { city: 'Mumbai', state: 'Maharashtra', days: 3 },
  '411': { city: 'Pune', state: 'Maharashtra', days: 3 },
  '500': { city: 'Hyderabad', state: 'Telangana', days: 2 },
  '560': { city: 'Bengaluru', state: 'Karnataka', days: 1 },
  '570': { city: 'Mysuru', state: 'Karnataka', days: 2 },
  '600': { city: 'Chennai', state: 'Tamil Nadu', days: 2 },
  '641': { city: 'Coimbatore', state: 'Tamil Nadu', days: 2 },
  '682': { city: 'Kochi', state: 'Kerala', days: 3 },
  '700': { city: 'Kolkata', state: 'West Bengal', days: 5 },
};

/** The longest it takes, used before we know where the shopper lives. */
export const SLOWEST_DAYS = 5;

export const isPin = (value: string) => /^[1-9]\d{5}$/.test(value);

export function placeForPin(pin: string): Place | null {
  return isPin(pin) ? (CITIES[pin.slice(0, 3)] ?? null) : null;
}

export function arrivalDate(from: Date, days: number): Date {
  const date = new Date(from);
  date.setUTCDate(date.getUTCDate() + days);
  return date;
}
