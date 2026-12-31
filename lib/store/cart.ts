import { findProduct, type Product } from './products';

export const CART_COOKIE = 'cart';
export const MAX_QUANTITY = 9;
export const FREE_DELIVERY_FROM = 999;
export const DELIVERY_FEE = 60;

/** What the cookie holds: product slug to quantity. Prices always come from the server. */
export type Cart = Readonly<Record<string, number>>;

export interface CartLine {
  product: Product;
  quantity: number;
  total: number;
}

export interface CartSummary {
  lines: CartLine[];
  count: number;
  goods: number;
  delivery: number;
  total: number;
}

const clamp = (quantity: number) => Math.min(Math.max(Math.trunc(quantity), 0), MAX_QUANTITY);

/** Reads the cookie. Anything unexpected in it is dropped, because visitors can edit cookies. */
export function parseCart(raw: string | undefined): Cart {
  if (!raw) return {};
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return {};
    const clean: Record<string, number> = {};
    for (const [slug, quantity] of Object.entries(data)) {
      if (!findProduct(slug) || typeof quantity !== 'number' || !Number.isFinite(quantity))
        continue;
      const safe = clamp(quantity);
      if (safe > 0) clean[slug] = safe;
    }
    return clean;
  } catch {
    return {};
  }
}

export function setQuantity(cart: Cart, slug: string, quantity: number): Cart {
  const { [slug]: _removed, ...rest } = cart;
  const safe = clamp(quantity);
  if (safe === 0 || !findProduct(slug)) return rest;
  // Spreading over the original keeps the line in its place when only the amount changes.
  return { ...cart, [slug]: safe };
}

export function addToCart(cart: Cart, slug: string): Cart {
  return setQuantity(cart, slug, (cart[slug] ?? 0) + 1);
}

export function deliveryFor(goods: number): number {
  return goods === 0 || goods >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}

export function summarise(cart: Cart): CartSummary {
  const lines: CartLine[] = [];
  for (const [slug, quantity] of Object.entries(cart)) {
    const product = findProduct(slug);
    if (product) lines.push({ product, quantity, total: product.price * quantity });
  }
  const goods = lines.reduce((sum, line) => sum + line.total, 0);
  const delivery = deliveryFor(goods);
  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    goods,
    delivery,
    total: goods + delivery,
  };
}
