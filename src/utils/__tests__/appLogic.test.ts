import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CATEGORIES,
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../../constants/categories';
import type { Transaction } from '../../db/database';
import { evaluateAmountExpression, normalizeNumericInput } from '../format';
import { computeMonthSummary } from '../summary';

describe('normalizeNumericInput & evaluateAmountExpression', () => {
  it('converts Arabic and Persian numerals and decimals', () => {
    expect(normalizeNumericInput('١٢٥٫٥٠')).toBe('125.50');
    expect(normalizeNumericInput('۳۵+۴۰٫۲۵', true)).toBe('35+40.25');
    expect(normalizeNumericInput('35++40abc', true)).toBe('35+40');
  });

  it('evaluates valid market sum expressions without eval', () => {
    expect(evaluateAmountExpression('35+40+25')).toBe(100);
    expect(evaluateAmountExpression('٢٥+٤٠.٥')).toBe(65.5);
    expect(evaluateAmountExpression('185.25')).toBe(185.25);
  });

  it('returns NaN for incomplete, zero, or invalid expressions', () => {
    expect(Number.isNaN(evaluateAmountExpression(''))).toBe(true);
    expect(Number.isNaN(evaluateAmountExpression('10+'))).toBe(true);
    expect(Number.isNaN(evaluateAmountExpression('+10'))).toBe(true);
    expect(Number.isNaN(evaluateAmountExpression('0'))).toBe(true);
    expect(Number.isNaN(evaluateAmountExpression('0+50'))).toBe(true);
  });
});

describe('computeMonthSummary (savings separation & MISC fallback)', () => {
  const categoriesMap = new Map<string, ExpenseCategory>(
    DEFAULT_CATEGORIES.map((c) => [c.id, c]),
  );

  it('excludes savings deposits from spending analytics and withdrawals from income', () => {
    const txs: Transaction[] = [
      {
        id: 1,
        type: 'income',
        amount: 5000,
        paymentMethod: 'كاش (نقدي)',
        note: 'مصروف الشهر',
        timestamp: '2026-12-01T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'income',
        amount: 500,
        paymentMethod: SAVINGS_WITHDRAW_METHOD,
        note: 'سحب من التحويش',
        timestamp: '2026-12-03T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 3,
        type: 'expense',
        amount: 1000,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'تحويش الشهر',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 4,
        type: 'expense',
        amount: 600,
        categoryId: 'veg_fruit',
        note: 'خضار',
        timestamp: '2026-12-05T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 5,
        type: 'expense',
        amount: 400,
        categoryId: 'deleted_custom_cat',
        note: 'بند محذوف',
        timestamp: '2026-12-05T12:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const summary = computeMonthSummary({
      monthKey: '2026-12',
      monthTransactions: txs,
      carryOverEnabled: true,
      priorBalance: 200,
      categoriesMap,
      todayKey: '2026-12-05',
    });

    expect(summary.monthIncome).toBe(5000);
    expect(summary.monthSavingsWithdrawn).toBe(500);
    expect(summary.monthSavingsAdded).toBe(1000);
    expect(summary.totalSpent).toBe(1000);
    expect(summary.todaySpent).toBe(1000);
    // (5000 + 200 + 500) - (1000 + 1000) = 3700
    expect(summary.remaining).toBe(3700);

    // Breakdown excludes savings and maps unknown category to MISC_CATEGORY
    expect(summary.breakdown).toHaveLength(2);
    expect(summary.breakdown.some((r) => r.category.id === SAVINGS_CATEGORY_ID)).toBe(false);
    expect(summary.breakdown[0].category.id).toBe('veg_fruit');
    expect(summary.breakdown[0].percentage).toBeCloseTo(60, 5);
    expect(summary.breakdown[1].category.id).toBe(MISC_CATEGORY.id);
    expect(summary.breakdown[1].percentage).toBeCloseTo(40, 5);
  });
});
