const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** 1234 becomes "₹1,234". */
export function inr(amount: number): string {
  return rupees.format(amount);
}

const deliveryDay = new Intl.DateTimeFormat('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'Asia/Kolkata',
});

/** A date like "Monday, 4 January", always in Indian time. */
export function dayInIndia(date: Date): string {
  return deliveryDay.format(date);
}
