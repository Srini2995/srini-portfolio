'use client';

import { useActionState, useEffect, useRef, useState, type InputHTMLAttributes } from 'react';
import { dayInIndia, inr } from '@/lib/format';
import { placeOrder } from '@/lib/store/actions';
import {
  emptyCheckout,
  paymentMethods,
  type CheckoutField,
  type CheckoutState,
} from '@/lib/store/checkout-fields';
import { arrivalDate, isPin, placeForPin, SLOWEST_DAYS } from '@/lib/store/delivery';
import styles from '../store.module.css';

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  name: CheckoutField;
  label: string;
  state: CheckoutState;
}

function Field({ name, label, state, onInput, ...input }: FieldProps) {
  /** The answer this field was edited after. Its error goes away until the next try. */
  const [editedAfter, setEditedAfter] = useState<CheckoutState | null>(null);
  const error = editedAfter === state ? undefined : state.errors[name];
  return (
    <div className={styles.field}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        required
        defaultValue={state.values[name]}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        onInput={(event) => {
          setEditedAfter(state);
          onInput?.(event);
        }}
        {...input}
      />
      {error && (
        <p id={`${name}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

/** "Bengaluru, Karnataka. Arrives by Friday, 1 January." once the PIN code is complete. */
function describeArrival(pin: string): string {
  if (!isPin(pin)) return '';
  const place = placeForPin(pin);
  const day = dayInIndia(arrivalDate(new Date(), place?.days ?? SLOWEST_DAYS));
  return `${place ? `${place.city}, ${place.state}. ` : ''}Arrives by ${day}.`;
}

export function CheckoutForm({ total }: { total: number }) {
  const [state, submit, sending] = useActionState(placeOrder, emptyCheckout);
  const [arrival, setArrival] = useState('');
  const form = useRef<HTMLFormElement>(null);

  // After a failed try, take the shopper straight to the first field to fix.
  useEffect(() => {
    if (Object.keys(state.errors).length === 0) return;
    form.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  return (
    <form ref={form} action={submit} noValidate className={styles.form}>
      <Field name="name" label="Full name" autoComplete="name" state={state} />
      <Field
        name="mobile"
        label="Mobile number, for the delivery call"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        state={state}
      />
      <Field
        name="pin"
        label="PIN code"
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={6}
        state={state}
        onInput={(event) => setArrival(describeArrival(event.currentTarget.value))}
      />
      <p role="status" className={styles.place}>
        {arrival}
      </p>
      <Field
        name="address"
        label="House number, street and area"
        autoComplete="street-address"
        state={state}
      />
      <fieldset
        className={styles.payment}
        aria-describedby={state.errors.payment ? 'payment-error' : undefined}
      >
        <legend>Pay with</legend>
        {paymentMethods.map((method) => (
          <label key={method.id}>
            <input
              type="radio"
              name="payment"
              value={method.id}
              defaultChecked={(state.values.payment ?? 'upi') === method.id}
            />
            <b>{method.label}</b>
            <span>{method.hint}</span>
          </label>
        ))}
      </fieldset>
      {state.errors.payment && (
        <p id="payment-error" className={styles.error}>
          {state.errors.payment}
        </p>
      )}
      <button type="submit" disabled={sending} className={styles.primary}>
        {sending ? 'Placing your order' : `Place order, ${inr(total)}`}
      </button>
      <p>No payment is taken, and no card or UPI details are asked for.</p>
    </form>
  );
}
