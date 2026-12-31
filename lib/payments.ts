export type Status = 'paid' | 'pending' | 'failed';
export type Method = 'UPI' | 'Card' | 'Netbanking';

export interface Payment {
  id: number;
  customer: string;
  method: Method;
  amount: number;
  status: Status;
  reason?: string;
  /** Seconds since midnight. */
  at: number;
}

const CUSTOMERS = [
  'Asha Rao',
  'Imran Sheikh',
  'Divya Nair',
  'Karan Mehta',
  'Lakshmi Iyer',
  'Rohan Das',
  'Sneha Patil',
  'Tenzin Dorje',
  'Priya Menon',
  'Joseph Mathew',
  'Meera Joshi',
  'Arjun Reddy',
] as const;
const METHODS: readonly Method[] = ['UPI', 'UPI', 'UPI', 'Card', 'Card', 'Netbanking'];
const REASONS = [
  'Bank did not answer in time',
  'Not enough balance',
  'Customer closed the app',
] as const;

/** Small repeatable random numbers, so the server and the browser agree on every row. */
function noise(seed: number): number {
  let value = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b);
  value = Math.imul(value ^ (value >>> 13), 0xc2b2ae35);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
}

const pick = <T>(list: readonly [T, ...T[]] | readonly T[], n: number): T =>
  list[Math.floor(n * list.length)] as T;

const OPENING = 9 * 3600;

export function paymentAt(id: number): Payment {
  const roll = noise(id * 5 + 3);
  const status: Status = roll < 0.12 ? 'failed' : roll < 0.2 ? 'pending' : 'paid';
  return {
    id,
    customer: pick(CUSTOMERS, noise(id * 5)),
    method: pick(METHODS, noise(id * 5 + 1)),
    amount: Math.round(noise(id * 5 + 2) ** 2 * 24000 + 80),
    status,
    at: (OPENING + id * 47 + Math.floor(noise(id * 5 + 4) * 30)) % 86400,
    ...(status === 'failed' ? { reason: pick(REASONS, noise(id * 7)) } : {}),
  };
}

export const FIRST_ID = 4000;

export function openingPayments(count: number): Payment[] {
  return Array.from({ length: count }, (_, index) => paymentAt(FIRST_ID - index));
}

export type StatusFilter = Status | 'all';

export function filterPayments(list: readonly Payment[], status: StatusFilter, search: string) {
  const text = search.trim().toLowerCase();
  return list.filter(
    (payment) =>
      (status === 'all' || payment.status === status) &&
      (text === '' ||
        payment.customer.toLowerCase().includes(text) ||
        payment.method.toLowerCase().includes(text) ||
        String(payment.id).includes(text)),
  );
}

export function totals(list: readonly Payment[]) {
  let settled = 0;
  let failed = 0;
  let paid = 0;
  for (const payment of list) {
    if (payment.status === 'paid') {
      settled += payment.amount;
      paid += 1;
    } else if (payment.status === 'failed') failed += 1;
  }
  const finished = paid + failed;
  return { settled, failed, rate: finished === 0 ? 0 : (paid / finished) * 100 };
}

export function clock(seconds: number): string {
  const part = (value: number) => String(Math.floor(value)).padStart(2, '0');
  return `${part(seconds / 3600)}:${part((seconds % 3600) / 60)}:${part(seconds % 60)}`;
}
