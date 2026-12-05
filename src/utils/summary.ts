import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import type { Transaction } from '../db/database';
import {
  getDaysForAverage,
  toLocalDateKey,
  type CategorySummaryRow,
} from './format';

export interface SavingsStatsResult {
  balance: number;
  monthAdded: number;
  monthWithdrawn: number;
}

export function resolveExpenseCategoryId(
  rawCategoryId: string | undefined,
  categoriesMap: Map<string, ExpenseCategory>,
): string {
  if (rawCategoryId === SAVINGS_CATEGORY_ID) return SAVINGS_CATEGORY_ID;
  if (rawCategoryId && categoriesMap.has(rawCategoryId)) return rawCategoryId;
  return MISC_CATEGORY.id;
}

export interface MonthSummaryResult {
  monthIncome: number;
  carriedOver: number;
  totalSpent: number;
  todaySpent: number;
  monthSavingsAdded: number;
  monthSavingsWithdrawn: number;
  remaining: number;
  dailyAverage: number;
  breakdown: CategorySummaryRow[];
}

export function computeMonthSummary(params: {
  monthKey: string;
  monthTransactions: Transaction[];
  carryOverEnabled: boolean;
  priorBalance: number;
  categoriesMap: Map<string, ExpenseCategory>;
  todayKey?: string;
}): MonthSummaryResult {
  const {
    monthKey,
    monthTransactions,
    carryOverEnabled,
    priorBalance,
    categoriesMap,
    todayKey = toLocalDateKey(new Date().toISOString()),
  } = params;

  let monthIncome = 0;
  let monthSavingsWithdrawn = 0;
  let totalSpent = 0;
  let monthSavingsAdded = 0;
  let todaySpent = 0;
  const categoryTotals = new Map<string, { total: number; count: number }>();

  for (const tx of monthTransactions) {
    if (tx.type === 'income') {
      if (tx.paymentMethod === SAVINGS_WITHDRAW_METHOD) {
        monthSavingsWithdrawn += tx.amount;
      } else {
        monthIncome += tx.amount;
      }
      continue;
    }

    // Expense branch
    if (tx.categoryId === SAVINGS_CATEGORY_ID) {
      monthSavingsAdded += tx.amount;
      continue;
    }

    totalSpent += tx.amount;
    if (toLocalDateKey(tx.timestamp) === todayKey) {
      todaySpent += tx.amount;
    }

    const catId = resolveExpenseCategoryId(tx.categoryId, categoriesMap);
    const prev = categoryTotals.get(catId);
    if (prev) {
      prev.total += tx.amount;
      prev.count += 1;
    } else {
      categoryTotals.set(catId, { total: tx.amount, count: 1 });
    }
  }

  const carriedOver = carryOverEnabled ? priorBalance : 0;
  const remaining =
    monthIncome + carriedOver + monthSavingsWithdrawn - (totalSpent + monthSavingsAdded);
  const days = getDaysForAverage(monthKey);
  const dailyAverage = totalSpent / days;

  const breakdown: CategorySummaryRow[] = Array.from(categoryTotals.entries())
    .map(([catId, data]) => {
      const category = categoriesMap.get(catId) ?? MISC_CATEGORY;
      return {
        category,
        total: data.total,
        count: data.count,
        percentage: totalSpent > 0 ? (data.total / totalSpent) * 100 : 0,
      };
    })
    .sort((a, b) => b.total - a.total);

  return {
    monthIncome: Math.round(monthIncome * 100) / 100,
    carriedOver: Math.round(carriedOver * 100) / 100,
    totalSpent: Math.round(totalSpent * 100) / 100,
    todaySpent: Math.round(todaySpent * 100) / 100,
    monthSavingsAdded: Math.round(monthSavingsAdded * 100) / 100,
    monthSavingsWithdrawn: Math.round(monthSavingsWithdrawn * 100) / 100,
    remaining: Math.round(remaining * 100) / 100,
    dailyAverage: Math.round(dailyAverage * 100) / 100,
    breakdown,
  };
}

export function computePrevMonthSpentForPeriod(
  prevMonthTransactions: Transaction[],
  maxDayOfMonth?: number,
): number {
  let spent = 0;
  for (const tx of prevMonthTransactions) {
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) {
      continue;
    }
    if (maxDayOfMonth !== undefined) {
      const dayNum = Number(toLocalDateKey(tx.timestamp).split('-')[2]);
      if (dayNum > maxDayOfMonth) continue;
    }
    spent += tx.amount;
  }
  return Math.round(spent * 100) / 100;
}

export function computeSavingsBalanceAt(
  allTransactions: Transaction[],
  targetIsoTimestamp: string,
  excludeTxId?: number,
): number {
  const targetMs = new Date(targetIsoTimestamp).getTime();
  const limitMs = Number.isNaN(targetMs) ? Date.now() : targetMs;
  let balance = 0;

  for (const tx of allTransactions) {
    if (excludeTxId !== undefined && tx.id === excludeTxId) continue;
    const txMs = new Date(tx.timestamp).getTime();
    if (Number.isNaN(txMs) || txMs > limitMs) continue;

    if (tx.type === 'expense' && tx.categoryId === SAVINGS_CATEGORY_ID) {
      balance += tx.amount;
    } else if (
      tx.type === 'income' &&
      tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
    ) {
      balance -= tx.amount;
    }
  }

  return Math.round(balance * 100) / 100;
}

export function computeSavingsStats(
  upToMonthTxs: Transaction[],
  monthKey: string,
): SavingsStatsResult {
  let balance = 0;
  let monthAdded = 0;
  let monthWithdrawn = 0;
  for (const tx of upToMonthTxs) {
    if (tx.type === 'expense' && tx.categoryId === SAVINGS_CATEGORY_ID) {
      balance += tx.amount;
      if (tx.monthKey === monthKey) monthAdded += tx.amount;
    } else if (
      tx.type === 'income' &&
      tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
    ) {
      balance -= tx.amount;
      if (tx.monthKey === monthKey) monthWithdrawn += tx.amount;
    }
  }
  return {
    balance: Math.round(balance * 100) / 100,
    monthAdded: Math.round(monthAdded * 100) / 100,
    monthWithdrawn: Math.round(monthWithdrawn * 100) / 100,
  };
}
