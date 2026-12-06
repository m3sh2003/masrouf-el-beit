import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
} from '../constants/categories';
import type { Transaction } from '../db/database';

export interface DuplicateExpenseWarning {
  matchedTx: Transaction;
  minutesAgo: number;
}

export function checkDuplicateExpense(params: {
  amount: number;
  categoryId: string;
  note?: string;
  timestampIso: string;
  recentTransactions: Transaction[];
  excludeTxId?: number;
  windowMinutes?: number;
}): DuplicateExpenseWarning | null {
  const {
    amount,
    categoryId,
    note,
    timestampIso,
    recentTransactions,
    excludeTxId,
    windowMinutes = 10,
  } = params;

  const targetMs = new Date(timestampIso).getTime();
  if (Number.isNaN(targetMs)) return null;
  const maxDeltaMs = windowMinutes * 60 * 1000;
  const normalizedTargetNote = note?.trim().toLowerCase() ?? '';

  let closest: { tx: Transaction; deltaMs: number } | null = null;

  for (const tx of recentTransactions) {
    if (excludeTxId !== undefined && tx.id === excludeTxId) continue;
    if (tx.type !== 'expense' || tx.categoryId !== categoryId) continue;
    if (Math.abs(tx.amount - amount) > 0.01) continue;

    const txMs = new Date(tx.timestamp).getTime();
    if (Number.isNaN(txMs)) continue;
    const deltaMs = Math.abs(targetMs - txMs);
    if (deltaMs > maxDeltaMs) continue;

    // If both transactions have explicit, clearly different notes outside a 2-minute double-tap window, skip false positive
    const txNoteNorm = tx.note.trim().toLowerCase();
    if (
      normalizedTargetNote &&
      txNoteNorm &&
      normalizedTargetNote !== txNoteNorm &&
      !normalizedTargetNote.includes(txNoteNorm) &&
      !txNoteNorm.includes(normalizedTargetNote) &&
      deltaMs > 2 * 60 * 1000
    ) {
      continue;
    }

    if (!closest || deltaMs < closest.deltaMs) {
      closest = { tx, deltaMs };
    }
  }

  if (!closest) return null;

  return {
    matchedTx: closest.tx,
    minutesAgo: Math.max(1, Math.round(closest.deltaMs / 60000)),
  };
}

export interface AmountAnomalyWarning {
  medianAmount: number;
  ratio: number;
}

export function checkAmountAnomaly(params: {
  amount: number;
  categoryId: string;
  historicalTransactions: Transaction[];
  excludeTxId?: number;
  multiplier?: number;
  minSamples?: number;
}): AmountAnomalyWarning | null {
  const {
    amount,
    categoryId,
    historicalTransactions,
    excludeTxId,
    multiplier = 3,
    minSamples = 4,
  } = params;

  if (
    amount < 100 ||
    categoryId === SAVINGS_CATEGORY_ID ||
    categoryId === MISC_CATEGORY.id
  ) {
    return null;
  }

  const samples: number[] = [];
  for (const tx of historicalTransactions) {
    if (excludeTxId !== undefined && tx.id === excludeTxId) continue;
    if (tx.type !== 'expense' || tx.categoryId !== categoryId) continue;
    if (tx.amount > 0) samples.push(tx.amount);
  }

  if (samples.length < minSamples) return null;

  samples.sort((a, b) => a - b);
  const mid = Math.floor(samples.length / 2);
  const medianAmount =
    samples.length % 2 === 1
      ? samples[mid]
      : (samples[mid - 1] + samples[mid]) / 2;

  if (medianAmount <= 0) return null;

  const ratio = amount / medianAmount;
  if (ratio < multiplier) return null;

  return {
    medianAmount: Math.round(medianAmount * 100) / 100,
    ratio: Math.round(ratio * 10) / 10,
  };
}

export interface FxRateDriftWarning {
  savedRate: number;
  diffPercent: number;
}

export function checkFxRateDrift(params: {
  foreignCurrency: string;
  primaryCurrencyCode: string;
  exchangeRate: number;
  savedRates: Record<string, number>;
  thresholdRatio?: number;
}): FxRateDriftWarning | null {
  const {
    foreignCurrency,
    primaryCurrencyCode,
    exchangeRate,
    savedRates,
    thresholdRatio = 0.15,
  } = params;

  const rateKey = `${foreignCurrency}->${primaryCurrencyCode}`;
  const savedRate = savedRates[rateKey];
  if (!savedRate || savedRate <= 0 || exchangeRate <= 0) return null;

  const diffRatio = Math.abs(exchangeRate - savedRate) / savedRate;
  if (diffRatio <= thresholdRatio) return null;

  return {
    savedRate,
    diffPercent: Math.round(diffRatio * 100),
  };
}
