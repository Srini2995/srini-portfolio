export type Animal = 'dog' | 'cat' | 'horse';
export type Cover = 'basic' | 'full';

export interface QuoteInput {
  animal: Animal;
  age: number;
  cover: Cover;
}

const BASE: Record<Animal, number> = { dog: 190, cat: 120, horse: 460 };
const COVER: Record<Cover, number> = { basic: 1, full: 1.6 };

export const MAX_AGE = 20;

/** Monthly price in Swedish kronor. The rates are invented for this demo. */
export function monthlyPrice({ animal, age, cover }: QuoteInput): number {
  const safeAge = Math.min(Math.max(age, 0), MAX_AGE);
  const ageFactor = 1 + Math.max(0, safeAge - 2) * 0.06;
  return Math.round(BASE[animal] * COVER[cover] * ageFactor);
}
