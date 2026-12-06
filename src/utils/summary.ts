import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import type { RecurringBill, Transaction } from '../db/database';
import {
  getDaysForAverage,
  normalizeArabicText,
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

export function isTransactionMatchingBill(
  tx: Transaction,
  bill: RecurringBill,
): boolean {
  if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) {
    return false;
  }
  if (tx.recurringBillId) {
    return tx.recurringBillId === bill.id;
  }
  const billNameNorm = normalizeArabicText(bill.name);
  if (!billNameNorm) return false;
  return (
    tx.categoryId === bill.categoryId &&
    normalizeArabicText(tx.note).includes(billNameNorm)
  );
}

export type BillPaymentStatusState = 'unpaid' | 'partial' | 'paid' | 'overpaid';

export interface BillPaymentStatus {
  bill: RecurringBill;
  status: BillPaymentStatusState;
  paymentCount: number;
  paidAmount: number;
  expectedAmount: number;
  remainingAmount: number;
  isEstimatedFromHistory: boolean;
}

export function computeBillPaymentStatuses(params: {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  historicalTransactions?: Transaction[];
}): BillPaymentStatus[] {
  const { bills, monthTransactions, historicalTransactions = [] } = params;

  return bills.map((bill) => {
    const matchedThisMonth = monthTransactions.filter((tx) =>
      isTransactionMatchingBill(tx, bill),
    );
    const paidAmount =
      Math.round(matchedThisMonth.reduce((sum, tx) => sum + tx.amount, 0) * 100) /
      100;
    const paymentCount = matchedThisMonth.length;

    let expectedAmount = 0;
    let isEstimatedFromHistory = false;

    if (bill.defaultAmount && bill.defaultAmount > 0) {
      expectedAmount = bill.defaultAmount;
    } else {
      const historyMatches = historicalTransactions
        .filter((tx) => isTransactionMatchingBill(tx, bill))
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
        .slice(0, 3);
      if (historyMatches.length > 0) {
        expectedAmount =
          Math.round(
            (historyMatches.reduce((sum, tx) => sum + tx.amount, 0) /
              historyMatches.length) *
              100,
          ) / 100;
        isEstimatedFromHistory = true;
      }
    }

    let status: BillPaymentStatusState = 'unpaid';
    let remainingAmount = 0;

    if (paymentCount === 0) {
      status = 'unpaid';
      remainingAmount = expectedAmount;
    } else if (expectedAmount > 0) {
      if (paidAmount + 0.01 < expectedAmount) {
        status = 'partial';
        remainingAmount =
          Math.round((expectedAmount - paidAmount) * 100) / 100;
      } else if (paidAmount > expectedAmount + 0.01) {
        status = 'overpaid';
        remainingAmount = 0;
      } else {
        status = 'paid';
        remainingAmount = 0;
      }
    } else {
      status = 'paid';
      remainingAmount = 0;
    }

    return {
      bill,
      status,
      paymentCount,
      paidAmount,
      expectedAmount,
      remainingAmount,
      isEstimatedFromHistory,
    };
  });
}

export interface RemainingBillsEstimate {
  unpaidBills: RecurringBill[];
  unpaidCount: number;
  estimatedTotal: number;
  hasEstimatedFromHistory: boolean;
}

export function estimateRemainingBills(params: {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  historicalTransactions?: Transaction[];
}): RemainingBillsEstimate {
  const statuses = computeBillPaymentStatuses(params);
  const unpaidBills: RecurringBill[] = [];
  let estimatedTotal = 0;
  let hasEstimatedFromHistory = false;

  for (const s of statuses) {
    if (s.status === 'unpaid' || s.status === 'partial') {
      unpaidBills.push(s.bill);
      if (s.remainingAmount > 0) {
        estimatedTotal += s.remainingAmount;
        if (s.isEstimatedFromHistory) {
          hasEstimatedFromHistory = true;
        }
      }
    }
  }

  return {
    unpaidBills,
    unpaidCount: unpaidBills.length,
    estimatedTotal: Math.round(estimatedTotal * 100) / 100,
    hasEstimatedFromHistory,
  };
}

export interface SafeToSpendResult {
  status: 'ok' | 'bills_shortfall' | 'deficit';
  safeDailyAmount: number;
  remainingDaysInMonth: number;
  unpaidBillsCount: number;
  estimatedRemainingBills: number;
  availableAfterBills: number;
}

export function computeSafeToSpend(params: {
  monthKey: string;
  remaining: number;
  unpaidBillsCount: number;
  estimatedRemainingBills: number;
  now?: Date;
}): SafeToSpendResult {
  const {
    monthKey,
    remaining,
    unpaidBillsCount,
    estimatedRemainingBills,
    now = new Date(),
  } = params;

  const [yearStr, monthStr] = monthKey.split('-');
  const totalDaysInMonth = new Date(Number(yearStr), Number(monthStr), 0).getDate();
  const currentDay = Math.min(totalDaysInMonth, Math.max(1, now.getDate()));
  const remainingDaysInMonth = Math.max(1, totalDaysInMonth - currentDay + 1);
  const availableAfterBills =
    Math.round((remaining - estimatedRemainingBills) * 100) / 100;

  if (remaining <= 0) {
    return {
      status: 'deficit',
      safeDailyAmount: 0,
      remainingDaysInMonth,
      unpaidBillsCount,
      estimatedRemainingBills,
      availableAfterBills,
    };
  }

  if (availableAfterBills <= 0) {
    return {
      status: 'bills_shortfall',
      safeDailyAmount: 0,
      remainingDaysInMonth,
      unpaidBillsCount,
      estimatedRemainingBills,
      availableAfterBills,
    };
  }

  return {
    status: 'ok',
    safeDailyAmount: Math.round((availableAfterBills / remainingDaysInMonth) * 100) / 100,
    remainingDaysInMonth,
    unpaidBillsCount,
    estimatedRemainingBills,
    availableAfterBills,
  };
}

export interface EndOfMonthForecastResult {
  status: 'surplus' | 'shortfall' | 'early';
  confidence: 'preliminary' | 'medium' | 'high';
  fixedSpent: number;
  variableSpent: number;
  variableDailyRate: number;
  projectedEndBalance: number;
  daysUntilZero: number | null;
  recommendedDailySaving: number | null;
  remainingDaysAfterToday: number;
  elapsedDays: number;
}

export function computeEndOfMonthForecast(params: {
  monthKey: string;
  monthTransactions: Transaction[];
  bills: RecurringBill[];
  remaining: number;
  estimatedRemainingBills: number;
  historicalVariableDailyRate?: number;
  now?: Date;
}): EndOfMonthForecastResult {
  const {
    monthKey,
    monthTransactions,
    bills,
    remaining,
    estimatedRemainingBills,
    historicalVariableDailyRate = 0,
    now = new Date(),
  } = params;

  const [yearStr, monthStr] = monthKey.split('-');
  const totalDaysInMonth = new Date(Number(yearStr), Number(monthStr), 0).getDate();
  const elapsedDays = Math.min(totalDaysInMonth, Math.max(1, now.getDate()));
  const remainingDaysAfterToday = Math.max(0, totalDaysInMonth - elapsedDays);

  let fixedSpent = 0;
  let variableSpent = 0;
  let expenseCount = 0;

  for (const tx of monthTransactions) {
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) {
      continue;
    }
    expenseCount += 1;
    const isFixed =
      Boolean(tx.recurringBillId) ||
      bills.some((bill) => isTransactionMatchingBill(tx, bill));
    if (isFixed) {
      fixedSpent += tx.amount;
    } else {
      variableSpent += tx.amount;
    }
  }

  fixedSpent = Math.round(fixedSpent * 100) / 100;
  variableSpent = Math.round(variableSpent * 100) / 100;

  const confidence: 'preliminary' | 'medium' | 'high' =
    elapsedDays < 5 || expenseCount < 8
      ? 'preliminary'
      : elapsedDays >= 15 && historicalVariableDailyRate > 0
        ? 'high'
        : 'medium';

  if (elapsedDays < 3 && variableSpent === 0 && historicalVariableDailyRate <= 0) {
    return {
      status: 'early',
      confidence: 'preliminary',
      fixedSpent,
      variableSpent,
      variableDailyRate: 0,
      projectedEndBalance: Math.round((remaining - estimatedRemainingBills) * 100) / 100,
      daysUntilZero: null,
      recommendedDailySaving: null,
      remainingDaysAfterToday,
      elapsedDays,
    };
  }

  // Staged historical blending across the month when prior comparable rate is available
  const rawVariableDaily = variableSpent / elapsedDays;
  let variableDailyRate = rawVariableDaily;
  if (historicalVariableDailyRate > 0) {
    const currentWeight =
      elapsedDays <= 3
        ? 0.25
        : elapsedDays <= 7
          ? 0.5
          : elapsedDays <= 14
            ? 0.7
            : 0.85;
    variableDailyRate =
      rawVariableDaily * currentWeight +
      historicalVariableDailyRate * (1 - currentWeight);
  }

  const projectedFutureVariable = variableDailyRate * remainingDaysAfterToday;
  const projectedEndBalance =
    Math.round((remaining - estimatedRemainingBills - projectedFutureVariable) * 100) /
    100;

  if (projectedEndBalance >= 0) {
    return {
      status: 'surplus',
      confidence,
      fixedSpent,
      variableSpent,
      variableDailyRate: Math.round(variableDailyRate * 100) / 100,
      projectedEndBalance,
      daysUntilZero: null,
      recommendedDailySaving: null,
      remainingDaysAfterToday,
      elapsedDays,
    };
  }

  const availableAfterBills = Math.max(0, remaining - estimatedRemainingBills);
  const daysUntilZero =
    variableDailyRate > 0
      ? Math.max(0, Math.floor(availableAfterBills / variableDailyRate))
      : 0;
  const remainingDaysIncludingToday = remainingDaysAfterToday + 1;
  const recommendedDailySaving = Math.max(
    1,
    Math.ceil(Math.abs(projectedEndBalance) / remainingDaysIncludingToday),
  );

  return {
    status: 'shortfall',
    confidence,
    fixedSpent,
    variableSpent,
    variableDailyRate: Math.round(variableDailyRate * 100) / 100,
    projectedEndBalance,
    daysUntilZero,
    recommendedDailySaving,
    remainingDaysAfterToday,
    elapsedDays,
  };
}
