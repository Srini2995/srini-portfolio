import { describe, expect, it } from 'vitest';
import {
  addToCart,
  DELIVERY_FEE,
  deliveryFor,
  MAX_QUANTITY,
  parseCart,
  setQuantity,
  summarise,
} from '@/lib/store/cart';
import { validateCheckout } from '@/lib/store/checkout';
import { arrivalDate, placeForPin } from '@/lib/store/delivery';
import { parseOrder } from '@/lib/store/order';
import { listProducts, products } from '@/lib/store/products';
import { fieldCount, longCheckout, priceAt, RACE_PRICE, shortCheckout } from '@/lib/store/race';

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
}

const good = {
  name: 'Asha Rao',
  mobile: '+91 98450-12345',
  pin: '560003',
  address: '14, 3rd Cross, Malleshwaram',
  payment: 'upi',
};

describe('cart', () => {
  it('ignores a cookie that was tampered with', () => {
    expect(parseCart('not json')).toEqual({});
    expect(parseCart('[1,2]')).toEqual({});
    expect(parseCart('{"gold-bar":1,"brass-filter":-4,"peaberry":"2"}')).toEqual({});
    expect(parseCart('{"brass-filter":500}')).toEqual({ 'brass-filter': MAX_QUANTITY });
  });

  it('keeps a line in place when its amount changes', () => {
    const cart = addToCart(addToCart({}, 'brass-filter'), 'peaberry');
    expect(Object.keys(setQuantity(cart, 'brass-filter', 3))).toEqual(['brass-filter', 'peaberry']);
  });

  it('removes a line at zero', () => {
    expect(setQuantity({ peaberry: 1 }, 'peaberry', 0)).toEqual({});
  });

  it('charges delivery below the limit only', () => {
    expect(deliveryFor(0)).toBe(0);
    expect(deliveryFor(998)).toBe(DELIVERY_FEE);
    expect(deliveryFor(999)).toBe(0);
  });

  it('adds up', () => {
    const { count, goods, total } = summarise({ peaberry: 2 });
    expect({ count, goods, total }).toEqual({ count: 2, goods: 840, total: 840 + DELIVERY_FEE });
  });
});

describe('checkout', () => {
  it('accepts a normal order and tidies the mobile number', () => {
    const result = validateCheckout(form(good));
    expect(result.ok && result.data.mobile).toBe('9845012345');
  });

  it('names every field that needs fixing and keeps what was typed', () => {
    const result = validateCheckout(form({ name: 'A', mobile: '12345', pin: '000000' }));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.state.errors).toSorted()).toEqual([
      'address',
      'mobile',
      'name',
      'payment',
      'pin',
    ]);
    expect(result.state.values.mobile).toBe('12345');
  });
});

describe('delivery', () => {
  it('finds the city from the PIN code', () => {
    expect(placeForPin('560003')?.city).toBe('Bengaluru');
    expect(placeForPin('999999')).toBeNull();
    expect(placeForPin('56')).toBeNull();
  });

  it('rolls over the end of the year', () => {
    expect(arrivalDate(new Date('2026-12-31T06:00:00Z'), 5).toISOString()).toContain('2027-01-05');
  });
});

describe('products', () => {
  it('has a unique address for each', () => {
    expect(new Set(products.map((product) => product.slug)).size).toBe(products.length);
  });

  it('filters, sorts, and shrugs off unknown filters', () => {
    expect(listProducts('coffee')).toHaveLength(2);
    expect(listProducts('shoes')).toHaveLength(products.length);
    const prices = listProducts(undefined, 'price').map((product) => product.price);
    expect(prices).toEqual(prices.toSorted((a, b) => a - b));
  });
});

describe('order receipt', () => {
  it('rejects anything that is not a receipt', () => {
    expect(parseOrder(undefined)).toBeNull();
    expect(parseOrder('{"number":1}')).toBeNull();
  });
});

describe('checkout race', () => {
  it('asks for far fewer fields in the short one', () => {
    expect(fieldCount(longCheckout)).toBe(15);
    expect(fieldCount(shortCheckout)).toBe(4);
  });

  it('raises the price along the long one', () => {
    expect(priceAt(longCheckout, 0, RACE_PRICE)).toBe(450);
    expect(priceAt(longCheckout, 2, RACE_PRICE)).toBe(510);
    expect(priceAt(longCheckout, 3, RACE_PRICE)).toBe(545);
  });
});
