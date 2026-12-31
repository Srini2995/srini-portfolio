import { z } from 'zod';
import { checkoutFields, type CheckoutErrors, type CheckoutState } from './checkout-fields';
import { isPin } from './delivery';

const checkoutSchema = z.object({
  name: z.string().trim().min(2, 'Enter the name to put on the parcel').max(80, 'Shorten the name'),
  mobile: z
    .string()
    .transform((value) => value.replaceAll(/[\s-]/g, '').replace(/^(\+91|0)/, ''))
    .refine((value) => /^[6-9]\d{9}$/.test(value), 'Enter a 10-digit mobile number'),
  pin: z.string().trim().refine(isPin, 'Enter a 6-digit PIN code'),
  address: z
    .string()
    .trim()
    .min(8, 'Add the house number and street')
    .max(200, 'Shorten the address'),
  payment: z.enum(['upi', 'card', 'cash'], { error: 'Choose how to pay' }),
});

export function validateCheckout(form: FormData) {
  const values: CheckoutState['values'] = {};
  for (const field of checkoutFields) {
    const value = form.get(field);
    if (typeof value === 'string') values[field] = value;
  }

  const result = checkoutSchema.safeParse({
    name: '',
    mobile: '',
    pin: '',
    address: '',
    ...values,
  });
  if (result.success) return { ok: true as const, data: result.data };

  const errors: CheckoutErrors = {};
  for (const issue of result.error.issues) {
    const field = checkoutFields.find((name) => name === issue.path[0]);
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { ok: false as const, state: { errors, values } satisfies CheckoutState };
}
