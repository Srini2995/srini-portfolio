import { z } from 'zod';

export const ORDER_COOKIE = 'order';

const orderSchema = z.object({
  number: z.string().max(20),
  total: z.number(),
  count: z.number(),
  days: z.number().max(30),
  payment: z.enum(['upi', 'card', 'cash']),
  placedAt: z.number(),
});

export type Order = z.infer<typeof orderSchema>;

export function parseOrder(raw: string | undefined): Order | null {
  if (!raw) return null;
  try {
    return orderSchema.safeParse(JSON.parse(raw)).data ?? null;
  } catch {
    return null;
  }
}
