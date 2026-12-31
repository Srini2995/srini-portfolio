/** Dates are plain "2027-01-04" strings, so time zones can never shift a day. */
export type Day = string;

const toUtc = (day: Day) => new Date(`${day}T00:00:00Z`);
const toDay = (date: Date): Day => date.toISOString().slice(0, 10);

export function addDays(day: Day, amount: number): Day {
  const date = toUtc(day);
  date.setUTCDate(date.getUTCDate() + amount);
  return toDay(date);
}

/** Moves by whole months and stays inside the target month: 31 January goes to 28 February. */
export function addMonths(day: Day, amount: number): Day {
  const date = toUtc(day);
  const wanted = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + amount);
  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(wanted, last));
  return toDay(date);
}

/** 0 is Monday and 6 is Sunday. */
export const weekday = (day: Day) => (toUtc(day).getUTCDay() + 6) % 7;

/** The weeks shown for a month, each starting on Monday. Days outside the month are null. */
export function monthGrid(day: Day): (Day | null)[][] {
  const first = `${day.slice(0, 7)}-01`;
  const month = first.slice(0, 7);
  const weeks: (Day | null)[][] = [];
  let cursor = addDays(first, -weekday(first));
  do {
    const week: (Day | null)[] = [];
    for (let i = 0; i < 7; i += 1) {
      week.push(cursor.startsWith(month) ? cursor : null);
      cursor = addDays(cursor, 1);
    }
    weeks.push(week);
  } while (cursor.startsWith(month));
  return weeks;
}

/** The clinic is closed on Sundays, and books from tomorrow up to 60 days ahead. */
export function isOpen(day: Day, today: Day): boolean {
  return day > today && day <= addDays(today, 60) && weekday(day) !== 6;
}

export function firstOpenDay(today: Day): Day {
  let day = addDays(today, 1);
  while (!isOpen(day, today)) day = addDays(day, 1);
  return day;
}

/** Where an arrow, Home, End or Page key moves to. Null means the key is not ours. */
export function moveByKey(day: Day, key: string): Day | null {
  switch (key) {
    case 'ArrowLeft':
      return addDays(day, -1);
    case 'ArrowRight':
      return addDays(day, 1);
    case 'ArrowUp':
      return addDays(day, -7);
    case 'ArrowDown':
      return addDays(day, 7);
    case 'Home':
      return addDays(day, -weekday(day));
    case 'End':
      return addDays(day, 6 - weekday(day));
    case 'PageUp':
      return addMonths(day, -1);
    case 'PageDown':
      return addMonths(day, 1);
    default:
      return null;
  }
}

const longDay = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
const monthName = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const sayDay = (day: Day) => longDay.format(toUtc(day));
export const sayMonth = (day: Day) => monthName.format(toUtc(day));
