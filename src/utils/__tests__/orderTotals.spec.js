import { describe, expect, it } from 'vitest';
import { applyDiscount, removeLine } from '../orderTotals';

describe('order totals', () => {
  it('removes only the chosen line, even when another one looks the same', () => {
    const rows = [{ id: 1, client_id: 1 }, { id: 2, client_id: 1 }, { id: 1, client_id: 1 }];

    expect(removeLine(rows, rows[0])).toEqual([rows[1], rows[2]]);
    expect(removeLine(rows, rows[0])[1]).toBe(rows[2]);
  });

  it('lowers the discount to the gross value and recalculates the net value', () => {
    const form = { gross_value: 20, discount: 30, net_value: 70 };
    applyDiscount(form);

    expect(form).toEqual({ gross_value: 20, discount: 20, net_value: 0 });
  });
});
