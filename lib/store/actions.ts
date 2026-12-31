'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { addToCart, CART_COOKIE, parseCart, setQuantity, summarise, type Cart } from './cart';
import { validateCheckout } from './checkout';
import type { CheckoutState } from './checkout-fields';
import { placeForPin, SLOWEST_DAYS } from './delivery';
import { ORDER_COOKIE, type Order } from './order';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production' && process.env.INSECURE_COOKIES !== '1',
  path: '/store',
} as const;

const ONE_WEEK = 60 * 60 * 24 * 7;
const TEN_MINUTES = 60 * 10;

async function readCart(): Promise<Cart> {
  return parseCart((await cookies()).get(CART_COOKIE)?.value);
}

async function saveCart(cart: Cart) {
  (await cookies()).set(CART_COOKIE, JSON.stringify(cart), { ...cookieOptions, maxAge: ONE_WEEK });
}

export async function addItem(slug: string) {
  await saveCart(addToCart(await readCart(), String(slug)));
}

export async function updateItem(slug: string, quantity: number) {
  await saveCart(setQuantity(await readCart(), String(slug), Number(quantity)));
}

/**
 * Pretend checkout. The name, mobile number and address are checked and then
 * thrown away. Only the totals are kept, for ten minutes, to show the receipt.
 */
export async function placeOrder(_previous: CheckoutState, form: FormData): Promise<CheckoutState> {
  const cart = summarise(await readCart());
  if (cart.count === 0) redirect('/store/cart');

  const result = validateCheckout(form);
  if (!result.ok) return result.state;

  const order: Order = {
    number: `ST-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
    total: cart.total,
    count: cart.count,
    days: placeForPin(result.data.pin)?.days ?? SLOWEST_DAYS,
    payment: result.data.payment,
    placedAt: Date.now(),
  };

  const jar = await cookies();
  jar.set(ORDER_COOKIE, JSON.stringify(order), { ...cookieOptions, maxAge: TEN_MINUTES });
  jar.set(CART_COOKIE, '', { ...cookieOptions, maxAge: 0 });
  redirect('/store/order');
}
