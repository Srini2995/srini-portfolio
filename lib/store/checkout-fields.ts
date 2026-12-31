/** The parts of checkout the browser needs. The validation library stays on the server. */

export const paymentMethods = [
  { id: 'upi', label: 'UPI', hint: 'Approve it in your UPI app' },
  { id: 'card', label: 'Card', hint: 'Credit or debit' },
  { id: 'cash', label: 'Cash', hint: 'Pay when it arrives' },
] as const;

export const checkoutFields = ['name', 'mobile', 'pin', 'address', 'payment'] as const;

export type CheckoutField = (typeof checkoutFields)[number];
export type CheckoutErrors = Partial<Record<CheckoutField, string>>;

export interface CheckoutState {
  errors: CheckoutErrors;
  /** What the shopper typed, so nothing is lost when a field needs fixing. */
  values: Partial<Record<CheckoutField, string>>;
}

export const emptyCheckout: CheckoutState = { errors: {}, values: {} };
