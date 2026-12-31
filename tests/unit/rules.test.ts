import { describe, expect, it } from 'vitest';
import { addMonths, firstOpenDay, isOpen, monthGrid, moveByKey } from '@/lib/calendar';
import { flows, ROW_COUNT, rowAt, sourcesOf, traceBack } from '@/lib/lineage';
import { formatMarket } from '@/lib/markets';
import { fixedSets, initialPlan, planReducer, totalDays } from '@/lib/orchestration';
import { filterPayments, openingPayments, paymentAt, totals } from '@/lib/payments';
import { monthlyPrice } from '@/lib/quote';
import { visibleRange } from '@/lib/use-virtual-rows';

describe('animal insurance quote', () => {
  it('costs more for full cover and for older animals', () => {
    const basic = monthlyPrice({ animal: 'dog', age: 2, cover: 'basic' });
    expect(monthlyPrice({ animal: 'dog', age: 2, cover: 'full' })).toBeGreaterThan(basic);
    expect(monthlyPrice({ animal: 'dog', age: 10, cover: 'basic' })).toBeGreaterThan(basic);
  });

  it('never goes below the youngest price or above the oldest', () => {
    const at = (age: number) => monthlyPrice({ animal: 'cat', age, cover: 'basic' });
    expect(at(-5)).toBe(at(0));
    expect(at(99)).toBe(at(20));
  });
});

describe('shipment planner', () => {
  it('adds what a service depends on', () => {
    const start = { ...initialPlan, chosen: ['pickup', 'linehaul', 'delivery'] as const };
    const next = planReducer(start, { type: 'toggle', id: 'cold' });
    expect(next.chosen).toEqual(['pickup', 'warehouse', 'cold', 'linehaul', 'delivery']);
    expect(next.note).toContain('both were added');
  });

  it('removes what depended on a removed service', () => {
    const cold = planReducer(initialPlan, { type: 'useSet', set: 'coldChain' });
    const next = planReducer(cold, { type: 'toggle', id: 'warehouse' });
    expect(next.chosen).toEqual(['pickup', 'customs', 'linehaul', 'delivery']);
    expect(next.mode).toBe('custom');
  });

  it('keeps the services every shipment needs', () => {
    const next = planReducer(initialPlan, { type: 'toggle', id: 'pickup' });
    expect(next.chosen).toEqual(fixedSets.standard);
    expect(next.note).toContain('it stays');
  });

  it('adds up the days', () => {
    expect(totalDays(fixedSets.standard)).toBe(7);
  });
});

describe('data lineage', () => {
  it('follows a field back to every source', () => {
    const sources = sourcesOf(traceBack('WS-NET-PAY'));
    expect(sources.toSorted()).toEqual(['EMP-HOURS', 'EMP-RATE', 'LOAN-AMT', 'TAX-RATE']);
  });

  it('leaves out fields that do not feed the target', () => {
    const trace = traceBack('RPT-TAX');
    expect(trace.fields.has('LOAN-AMT')).toBe(false);
    expect(trace.fields.has('WS-NET-PAY')).toBe(false);
  });

  it('stops when the data goes round in a circle', () => {
    const loop = [...flows, { from: 'WS-NET-PAY', to: 'EMP-HOURS' }];
    expect(traceBack('WS-NET-PAY', loop).fields.size).toBeLessThanOrEqual(10);
  });
});

describe('virtual rows', () => {
  const options = { count: ROW_COUNT, rowHeight: 36, viewHeight: 324, spare: 6 };

  it('draws only a handful of rows', () => {
    const { first, last } = visibleRange(36 * 50_000, options);
    expect(first).toBe(49_994);
    expect(last - first).toBeLessThan(25);
  });

  it('stays inside the list at both ends', () => {
    expect(visibleRange(0, options).first).toBe(0);
    expect(visibleRange(36 * ROW_COUNT, options).last).toBe(ROW_COUNT - 1);
  });

  it('can describe any row', () => {
    for (const index of [0, 1, 4_321, ROW_COUNT - 1]) {
      const row = rowAt(index);
      expect(row.line).toBe(index + 1);
      expect(row.field).not.toBe('');
    }
  });
});

describe('payments', () => {
  it('gives the same payment for the same number', () => {
    expect(paymentAt(4000)).toEqual(paymentAt(4000));
  });

  it('gives a reason for failures only', () => {
    for (const payment of openingPayments(300)) {
      expect(Boolean(payment.reason)).toBe(payment.status === 'failed');
      expect(payment.customer).toBeTruthy();
    }
  });

  it('filters by status and text together', () => {
    const found = filterPayments(openingPayments(300), 'paid', '  ASHA ');
    expect(found.length).toBeGreaterThan(0);
    expect(found.every((p) => p.status === 'paid' && p.customer === 'Asha Rao')).toBe(true);
  });

  it('does not divide by zero', () => {
    expect(totals([]).rate).toBe(0);
  });
});

describe('calendar', () => {
  it('starts weeks on Monday', () => {
    const [firstWeek] = monthGrid('2027-01-15');
    expect(firstWeek).toEqual([null, null, null, null, '2027-01-01', '2027-01-02', '2027-01-03']);
  });

  it('covers every day of a month once', () => {
    const days = monthGrid('2028-02-10').flat().filter(Boolean);
    expect(days).toHaveLength(29);
    expect(new Set(days).size).toBe(29);
  });

  it('stays inside a shorter month', () => {
    expect(addMonths('2027-01-31', 1)).toBe('2027-02-28');
    expect(addMonths('2027-03-31', -1)).toBe('2027-02-28');
  });

  it('is closed on Sundays, today and far ahead', () => {
    expect(isOpen('2027-01-03', '2026-12-31')).toBe(false);
    expect(isOpen('2026-12-31', '2026-12-31')).toBe(false);
    expect(isOpen('2027-06-01', '2026-12-31')).toBe(false);
    expect(firstOpenDay('2027-01-02')).toBe('2027-01-04');
  });

  it('moves with the keyboard across months', () => {
    expect(moveByKey('2027-01-31', 'ArrowRight')).toBe('2027-02-01');
    expect(moveByKey('2027-01-06', 'Home')).toBe('2027-01-04');
    expect(moveByKey('2027-01-06', 'End')).toBe('2027-01-10');
    expect(moveByKey('2027-01-06', 'a')).toBeNull();
  });
});

describe('markets', () => {
  it('writes money and dates the local way', () => {
    expect(formatMarket('en-US').worth).toBe('$12.25');
    expect(formatMarket('fr-FR').worth).toContain('15,60');
    expect(formatMarket('fr-FR').prizeDate).toBe('14 mars 2027');
    expect(formatMarket('en-US').prizeDate).toBe('March 14, 2027');
  });
});
