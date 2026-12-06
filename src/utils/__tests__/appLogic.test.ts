import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CATEGORIES,
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../../constants/categories';
import type { Transaction } from '../../db/database';
import {
  evaluateAmountExpression,
  normalizeArabicText,
  normalizeNumericInput,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../format';
import {
  computeMonthSummary,
  computePrevMonthSpentForPeriod,
  computeSavingsBalanceAt,
  computeSavingsStats,
  resolveExpenseCategoryId,
} from '../summary';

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

  it('distinguishes English thousands commas from decimal commas', () => {
    expect(normalizeNumericInput('1,000')).toBe('1000');
    expect(normalizeNumericInput('1,250,000')).toBe('1250000');
    expect(normalizeNumericInput('1,250.50')).toBe('1250.50');
    expect(normalizeNumericInput('12,5')).toBe('12.5');
    expect(normalizeNumericInput('0,500')).toBe('0.500');
    expect(evaluateAmountExpression('1,000+2,500+35,5')).toBe(3535.5);
  });

  it('preserves commas properly during live typing of 1,000 and 12,5 decimals', () => {
    const simulateTyping = (input: string, fn: (raw: string) => string): string => {
      let current = '';
      for (const ch of input) current = fn(current + ch);
      return current;
    };

    const typedThousand = simulateTyping('1,000', (raw) =>
      sanitizeLiveNumericInput(raw, true),
    );
    expect(evaluateAmountExpression(typedThousand)).toBe(1000);
    expect(parseNumericInput(typedThousand)).toBe(1000);

    const typedDecimal = simulateTyping('12,5', (raw) =>
      sanitizeLiveNumericInput(raw, true),
    );
    expect(evaluateAmountExpression(typedDecimal)).toBe(12.5);
    expect(parseNumericInput(typedDecimal)).toBe(12.5);

    const typedMixedExpr = simulateTyping('1,000+25,5', (raw) =>
      sanitizeLiveNumericInput(raw, true),
    );
    expect(evaluateAmountExpression(typedMixedExpr)).toBe(1025.5);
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

  it('computes same-period previous month spending excluding savings', () => {
    const prevTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 300,
        categoryId: 'veg_fruit',
        note: 'يوم 2',
        timestamp: '2026-11-02T12:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 2,
        type: 'expense',
        amount: 1000,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'تحويش يوم 3',
        timestamp: '2026-11-03T12:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 3,
        type: 'expense',
        amount: 500,
        categoryId: 'groceries',
        note: 'يوم 20',
        timestamp: '2026-11-20T12:00:00.000Z',
        monthKey: '2026-11',
      },
    ];

    expect(computePrevMonthSpentForPeriod(prevTxs, 5)).toBe(300);
    expect(computePrevMonthSpentForPeriod(prevTxs)).toBe(800);
  });

  it('normalizes Arabic letters (alef, taa marbuta, yaa, tashkeel)', () => {
    expect(normalizeArabicText('أَخْبَارٌ وإِنْتَرْنِت')).toBe('اخبار وانترنت');
    expect(normalizeArabicText('فاتورة كهرباء')).toBe('فاتوره كهرباء');
    expect(normalizeArabicText('شاي وقهوة وملبّس')).toBe('شاي وقهوه وملبس');
    expect(normalizeArabicText('مستشفى ومشتريات')).toBe('مستشفي ومشتريات');
  });

  it('computes savings balance accurately at a historical timestamp', () => {
    const txs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 400,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'حجز 1',
        timestamp: '2026-11-05T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 2,
        type: 'income',
        amount: 150,
        paymentMethod: SAVINGS_WITHDRAW_METHOD,
        note: 'سحب 1',
        timestamp: '2026-11-10T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 3,
        type: 'expense',
        amount: 1000,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'حجز ديسمبر',
        timestamp: '2026-12-01T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    // Before Dec 1 deposit, balance on Nov 15 is 400 - 150 = 250
    expect(computeSavingsBalanceAt(txs, '2026-11-15T10:00:00.000Z')).toBe(250);
    // Editing withdrawal id=2 excludes its 150 -> available at Nov 10 is 400
    expect(computeSavingsBalanceAt(txs, '2026-11-10T10:00:00.000Z', 2)).toBe(400);
    // After Dec 1 deposit -> 1250
    expect(computeSavingsBalanceAt(txs, '2026-12-05T10:00:00.000Z')).toBe(1250);
  });

  it('resolves deleted custom categories to MISC_CATEGORY and exposes negative savings deficit', () => {
    expect(resolveExpenseCategoryId('deleted_custom_cat', categoriesMap)).toBe(
      MISC_CATEGORY.id,
    );
    expect(resolveExpenseCategoryId('veg_fruit', categoriesMap)).toBe('veg_fruit');
    expect(resolveExpenseCategoryId(SAVINGS_CATEGORY_ID, categoriesMap)).toBe(
      SAVINGS_CATEGORY_ID,
    );

    const deficitTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 300,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'إيداع مخفّض لاحقاً',
        timestamp: '2026-12-01T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'income',
        amount: 500,
        paymentMethod: SAVINGS_WITHDRAW_METHOD,
        note: 'سحب سابق',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];
    expect(computeSavingsStats(deficitTxs, '2026-12')).toEqual({
      balance: -200,
      monthAdded: 300,
      monthWithdrawn: 500,
    });
  });
});
