import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import type { RecurringBill, SavingsGoal, Transaction } from '../db/database';
import {
  formatEGP,
  getCurrentMonthKey,
  normalizeArabicText,
  shiftMonthKey,
  toLocalDateKey,
} from './format';
import {
  isTransactionMatchingBill,
  resolveExpenseCategoryId,
} from './summary';

const ARABIC_SHORT_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
] as const;

const ARABIC_WEEKDAY_NAMES = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
] as const;

export interface MonthlyTrendPoint {
  monthKey: string;
  shortLabel: string;
  income: number;
  spent: number;
  saved: number;
}

export function computeSixMonthTrend(
  allTransactions: Transaction[],
  endMonthKey: string,
): MonthlyTrendPoint[] {
  const monthKeys: string[] = [];
  for (let delta = -5; delta <= 0; delta++) {
    monthKeys.push(shiftMonthKey(endMonthKey, delta));
  }

  const buckets = new Map<
    string,
    { income: number; spent: number; saved: number }
  >();
  for (const key of monthKeys) {
    buckets.set(key, { income: 0, spent: 0, saved: 0 });
  }

  for (const tx of allTransactions) {
    const bucket = buckets.get(tx.monthKey);
    if (!bucket) continue;

    if (tx.type === 'income') {
      if (tx.paymentMethod !== SAVINGS_WITHDRAW_METHOD) {
        bucket.income += tx.amount;
      }
    } else if (tx.categoryId === SAVINGS_CATEGORY_ID) {
      bucket.saved += tx.amount;
    } else {
      bucket.spent += tx.amount;
    }
  }

  return monthKeys.map((key) => {
    const [, mStr] = key.split('-');
    const mIdx = Number(mStr) - 1;
    const b = buckets.get(key)!;
    return {
      monthKey: key,
      shortLabel: ARABIC_SHORT_MONTHS[mIdx] ?? mStr,
      income: Math.round(b.income * 100) / 100,
      spent: Math.round(b.spent * 100) / 100,
      saved: Math.round(b.saved * 100) / 100,
    };
  });
}

export function computeHistoricalVariableDailyRate(
  historicalTransactions: Transaction[],
  bills: RecurringBill[],
  currentMonthKey: string,
): number {
  const priorKeys = new Set([
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
  ]);

  const monthTotals = new Map<string, number>();
  for (const tx of historicalTransactions) {
    if (!priorKeys.has(tx.monthKey)) continue;
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) {
      continue;
    }
    const isFixed =
      Boolean(tx.recurringBillId) ||
      bills.some((bill) => isTransactionMatchingBill(tx, bill));
    if (isFixed) continue;
    monthTotals.set(tx.monthKey, (monthTotals.get(tx.monthKey) ?? 0) + tx.amount);
  }

  if (monthTotals.size === 0) return 0;

  let sumDailyRates = 0;
  for (const [mKey, spent] of monthTotals.entries()) {
    const [yStr, mStr] = mKey.split('-');
    const days = new Date(Number(yStr), Number(mStr), 0).getDate();
    sumDailyRates += spent / Math.max(1, days);
  }

  return Math.round((sumDailyRates / monthTotals.size) * 100) / 100;
}

export interface BillDuePrediction {
  billId: string;
  billName: string;
  typicalStartDay: number;
  typicalEndDay: number;
}

export function computeBillDuePredictions(params: {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  historicalTransactions: Transaction[];
  currentMonthKey: string;
  todayDayOfMonth: number;
}): Map<string, BillDuePrediction> {
  const {
    bills,
    monthTransactions,
    historicalTransactions,
    currentMonthKey,
    todayDayOfMonth,
  } = params;

  const priorMonths = [
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
  ];
  const priorMonthSet = new Set(priorMonths);
  const predictions = new Map<string, BillDuePrediction>();

  for (const bill of bills) {
    const isPaidThisMonth = monthTransactions.some((tx) =>
      isTransactionMatchingBill(tx, bill),
    );
    if (isPaidThisMonth) continue;

    const paymentDaysByMonth = new Map<string, number>();
    for (const tx of historicalTransactions) {
      if (!priorMonthSet.has(tx.monthKey)) continue;
      if (!isTransactionMatchingBill(tx, bill)) continue;
      const day = Number(toLocalDateKey(tx.timestamp).split('-')[2]);
      if (Number.isFinite(day) && !paymentDaysByMonth.has(tx.monthKey)) {
        paymentDaysByMonth.set(tx.monthKey, day);
      }
    }

    const days = Array.from(paymentDaysByMonth.values());
    if (days.length < 2) continue;

    const minDay = Math.min(...days);
    const maxDay = Math.max(...days);
    if (maxDay - minDay <= 7 && todayDayOfMonth > maxDay) {
      predictions.set(bill.id, {
        billId: bill.id,
        billName: bill.name,
        typicalStartDay: minDay,
        typicalEndDay: maxDay,
      });
    }
  }

  return predictions;
}

export interface InsightAction {
  label: string;
  type: 'pay_bill' | 'filter_category' | 'add_income' | 'add_recurring_bill';
  targetId: string;
  payload?: {
    name: string;
    categoryId: string;
    defaultAmount: number;
  };
}

export interface SmartInsight {
  id: string;
  kind:
    | 'bill_due'
    | 'budget_pace'
    | 'category_spike'
    | 'recurring_candidate'
    | 'data_quality'
    | 'weekday_rhythm'
    | 'hijri_season'
    | 'fx_stale';
  title: string;
  detail: string;
  evidence?: string;
  tone: 'amber' | 'teal' | 'rose';
  action?: InsightAction;
}

const HIJRI_FORMATTER = (() => {
  try {
    return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      month: 'numeric',
      day: 'numeric',
    });
  } catch {
    return null;
  }
})();

const HIJRI_DAY_CACHE = new Map<string, { hMonth: number; hDay: number } | null>();

function getHijriMonthDay(date: Date): { hMonth: number; hDay: number } | null {
  if (!HIJRI_FORMATTER || Number.isNaN(date.getTime())) return null;
  const cacheKey = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  const cached = HIJRI_DAY_CACHE.get(cacheKey);
  if (cached !== undefined) return cached;

  try {
    const parts = HIJRI_FORMATTER.formatToParts(date);
    const hMonth = Number(parts.find((p) => p.type === 'month')?.value);
    const hDay = Number(parts.find((p) => p.type === 'day')?.value);
    const val =
      Number.isFinite(hMonth) && Number.isFinite(hDay) ? { hMonth, hDay } : null;
    if (HIJRI_DAY_CACHE.size < 400) HIJRI_DAY_CACHE.set(cacheKey, val);
    return val;
  } catch {
    HIJRI_DAY_CACHE.set(cacheKey, null);
    return null;
  }
}

export function getHijriSeasonNotice(
  now = new Date(),
  allTransactions: Transaction[] = [],
): SmartInsight | null {
  const cur = getHijriMonthDay(now);
  if (!cur) return null;
  const { hMonth, hDay } = cur;

  if (hMonth === 8 && hDay >= 15) {
    const daysLeft = Math.max(1, 30 - hDay);
    // Check if historical Ramadan months exist to compute actual historical % uplift
    let historicalLiftText = '';
    if (allTransactions.length > 0) {
      const ramadanMonthTotals = new Map<string, number>();
      const regularMonthTotals = new Map<string, number>();
      const currentMonthKey = getCurrentMonthKey(now);

      for (const tx of allTransactions) {
        if (
          tx.type !== 'expense' ||
          tx.categoryId === SAVINGS_CATEGORY_ID ||
          tx.monthKey === currentMonthKey
        ) {
          continue;
        }
        const hInfo = getHijriMonthDay(new Date(tx.timestamp));
        if (!hInfo) continue;
        if (hInfo.hMonth === 9) {
          ramadanMonthTotals.set(
            tx.monthKey,
            (ramadanMonthTotals.get(tx.monthKey) ?? 0) + tx.amount,
          );
        } else {
          regularMonthTotals.set(
            tx.monthKey,
            (regularMonthTotals.get(tx.monthKey) ?? 0) + tx.amount,
          );
        }
      }

      if (ramadanMonthTotals.size >= 1 && regularMonthTotals.size >= 2) {
        const ramAvg =
          Array.from(ramadanMonthTotals.values()).reduce((s, v) => s + v, 0) /
          ramadanMonthTotals.size;
        const regAvg =
          Array.from(regularMonthTotals.values()).reduce((s, v) => s + v, 0) /
          regularMonthTotals.size;
        if (regAvg > 0 && ramAvg > regAvg) {
          const pct = Math.round(((ramAvg - regAvg) / regAvg) * 100);
          if (pct >= 10) {
            historicalLiftText = ` (تاريخياً مصاريفك بتزيد ~${pct}%)`;
          }
        }
      }
    }

    return {
      id: 'hijri_ramadan_soon',
      kind: 'hijri_season',
      title: `رمضان على الأبواب (باقي ~${daysLeft} يوم)`,
      detail: `موسمياً مصاريف البقالة واللحوم بتزيد${historicalLiftText} — راجعي ميزانية الشهر`,
      tone: 'teal',
    };
  }
  if (hMonth === 9 && hDay >= 20) {
    return {
      id: 'hijri_eid_fitr',
      kind: 'hijri_season',
      title: 'عيد الفطر قرب',
      detail: 'تذكير لطيف لحجز ميزانية الملابس والعيديات والمخبوزات',
      tone: 'teal',
    };
  }
  if (hMonth === 12 && hDay >= 1 && hDay <= 9) {
    return {
      id: 'hijri_eid_adha',
      kind: 'hijri_season',
      title: 'موسم عيد الأضحى',
      detail: 'تذكير لمراجعة بند اللحوم والمناسبات قبل العيد',
      tone: 'teal',
    };
  }
  return null;
}

export function getStaleFxInsight(
  exchangeRates: Record<string, number>,
  exchangeRateUpdatedAt: Record<string, string>,
  now = new Date(),
): SmartInsight | null {
  const rateKeys = Object.keys(exchangeRates);
  if (rateKeys.length === 0) return null;

  for (const rk of rateKeys) {
    const updatedIso = exchangeRateUpdatedAt[rk];
    if (!updatedIso) continue;
    const ms = new Date(updatedIso).getTime();
    if (Number.isNaN(ms)) continue;
    const ageDays = Math.floor((now.getTime() - ms) / (24 * 60 * 60 * 1000));
    if (ageDays >= 30) {
      const foreignCode = rk.split('->')[0] ?? rk;
      return {
        id: `fx_stale_${rk}`,
        kind: 'fx_stale',
        title: `سعر صرف ${foreignCode} قديم نسبياً`,
        detail: `تم حفظه منذ ${ageDays} يوماً — تأكدي من تحديثه عند التحويل القادم`,
        tone: 'amber',
      };
    }
  }
  return null;
}

export function computeSuggestedCategoryBudgets(
  allTransactions: Transaction[],
  categories: ExpenseCategory[],
  currentMonthKey: string,
): Record<string, number> {
  const priorMonths = new Set([
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
    shiftMonthKey(currentMonthKey, -4),
    shiftMonthKey(currentMonthKey, -5),
    shiftMonthKey(currentMonthKey, -6),
  ]);

  const activePriorMonths = new Set<string>();
  const catMonthTotals = new Map<string, Map<string, number>>();
  for (const tx of allTransactions) {
    if (!priorMonths.has(tx.monthKey)) continue;
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    activePriorMonths.add(tx.monthKey);
    const catId = tx.categoryId ?? MISC_CATEGORY.id;
    let mMap = catMonthTotals.get(catId);
    if (!mMap) {
      mMap = new Map();
      catMonthTotals.set(catId, mMap);
    }
    mMap.set(tx.monthKey, (mMap.get(tx.monthKey) ?? 0) + tx.amount);
  }

  if (activePriorMonths.size < 2) return {};
  const activeMonthsList = Array.from(activePriorMonths);

  const suggested: Record<string, number> = {};
  for (const cat of categories) {
    if (cat.id === SAVINGS_CATEGORY_ID) continue;
    const mMap = catMonthTotals.get(cat.id);
    if (!mMap || mMap.size === 0) continue;
    // Include zero-spend active months so occasional one-off purchases don't inflate monthly budgets
    const values = activeMonthsList
      .map((mk) => mMap.get(mk) ?? 0)
      .sort((a, b) => a - b);
    const p75Idx = Math.min(values.length - 1, Math.floor(values.length * 0.75));
    const raw = values[p75Idx];
    if (raw > 0) {
      // Round up to nearest 50 for clean household budget caps
      suggested[cat.id] = Math.max(50, Math.ceil(raw / 50) * 50);
    }
  }
  return suggested;
}

export function computeAdaptiveReminderHour(
  allTransactions: Transaction[],
): number | null {
  const hours: number[] = [];
  for (const tx of allTransactions) {
    if (tx.type !== 'expense') continue;
    const d = new Date(tx.timestamp);
    if (Number.isNaN(d.getTime())) continue;
    hours.push(d.getHours());
  }
  if (hours.length < 10) return null;
  hours.sort((a, b) => a - b);
  return hours[Math.floor(hours.length / 2)];
}

export interface GoalEtaResult {
  weeksToGoal: number | null;
  avgMonthlySavings: number;
  boostedWeeklyExtra: number;
  boostedWeeksSaved: number | null;
}

export function computeGoalEta(params: {
  savingsGoal: SavingsGoal | null;
  savingsBalance: number;
  allTransactions: Transaction[];
  currentMonthKey: string;
}): GoalEtaResult | null {
  const { savingsGoal, savingsBalance, allTransactions, currentMonthKey } = params;
  if (!savingsGoal || savingsGoal.targetAmount <= 0) return null;
  const remainingForGoal = Math.max(0, savingsGoal.targetAmount - Math.max(0, savingsBalance));
  if (remainingForGoal <= 0) return null;

  const recentKeys = [
    currentMonthKey,
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
  ];
  const monthNet = new Map<string, number>();
  for (const tx of allTransactions) {
    if (!recentKeys.includes(tx.monthKey)) continue;
    if (tx.type === 'expense' && tx.categoryId === SAVINGS_CATEGORY_ID) {
      monthNet.set(tx.monthKey, (monthNet.get(tx.monthKey) ?? 0) + tx.amount);
    } else if (tx.type === 'income' && tx.paymentMethod === SAVINGS_WITHDRAW_METHOD) {
      monthNet.set(tx.monthKey, (monthNet.get(tx.monthKey) ?? 0) - tx.amount);
    }
  }

  const activeMonths = Array.from(monthNet.values()).filter((v) => v > 0);
  const avgMonthlySavings =
    activeMonths.length > 0
      ? Math.round((activeMonths.reduce((s, v) => s + v, 0) / activeMonths.length) * 100) / 100
      : 0;

  const weeklyRate = avgMonthlySavings / 4.33;
  const weeksToGoal =
    weeklyRate > 0 ? Math.max(1, Math.ceil(remainingForGoal / weeklyRate)) : null;

  const boostedWeeklyExtra = Math.max(50, Math.round((remainingForGoal / 12) / 50) * 50);
  const boostedWeeksSaved =
    weeksToGoal !== null && weeklyRate + boostedWeeklyExtra > 0
      ? Math.max(
          0,
          weeksToGoal - Math.ceil(remainingForGoal / (weeklyRate + boostedWeeklyExtra)),
        )
      : null;

  return {
    weeksToGoal,
    avgMonthlySavings,
    boostedWeeklyExtra,
    boostedWeeksSaved,
  };
}

export interface MonthCloseChecklistResult {
  shouldShow: boolean;
  allBillsPaid: boolean;
  unpaidBillsCount: number;
  hasSavingsThisMonth: boolean;
  hasBackupThisMonth: boolean;
}

export function computeMonthCloseChecklist(params: {
  currentMonthKey: string;
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  monthSavingsAdded: number;
  lastBackupAt: string | null;
  now?: Date;
}): MonthCloseChecklistResult {
  const {
    currentMonthKey,
    bills,
    monthTransactions,
    monthSavingsAdded,
    lastBackupAt,
    now = new Date(),
  } = params;

  const [yStr, mStr] = currentMonthKey.split('-');
  const totalDays = new Date(Number(yStr), Number(mStr), 0).getDate();
  const shouldShow = now.getDate() >= totalDays - 3;

  const unpaidBillsCount = bills.filter(
    (b) => !monthTransactions.some((tx) => isTransactionMatchingBill(tx, b)),
  ).length;

  const hasBackupThisMonth = Boolean(
    lastBackupAt && lastBackupAt.slice(0, 7) === currentMonthKey,
  );

  return {
    shouldShow,
    allBillsPaid: unpaidBillsCount === 0,
    unpaidBillsCount,
    hasSavingsThisMonth: monthSavingsAdded > 0,
    hasBackupThisMonth,
  };
}

export interface RecurringCandidate {
  id: string;
  name: string;
  categoryId: string;
  medianAmount: number;
  typicalStartDay: number;
  typicalEndDay: number;
  monthsCount: number;
}

export function detectRecurringCandidates(params: {
  allTransactions: Transaction[];
  bills: RecurringBill[];
  currentMonthKey: string;
}): RecurringCandidate[] {
  const { allTransactions, bills, currentMonthKey } = params;
  const recent4Months = new Set([
    currentMonthKey,
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
  ]);

  const groups = new Map<
    string,
    {
      displayName: string;
      categoryId: string;
      months: Set<string>;
      amounts: number[];
      days: number[];
    }
  >();

  for (const tx of allTransactions) {
    if (
      tx.type !== 'expense' ||
      tx.categoryId === SAVINGS_CATEGORY_ID ||
      !tx.categoryId ||
      !recent4Months.has(tx.monthKey)
    ) {
      continue;
    }
    if (tx.recurringBillId || bills.some((b) => isTransactionMatchingBill(tx, b))) {
      continue;
    }
    const rawNote = tx.note.trim();
    const norm = normalizeArabicText(rawNote);
    if (norm.length < 3) continue;

    const key = `${tx.categoryId}::${norm}`;
    const day = Number(toLocalDateKey(tx.timestamp).split('-')[2]);
    const existing = groups.get(key);
    if (existing) {
      existing.months.add(tx.monthKey);
      existing.amounts.push(tx.amount);
      if (Number.isFinite(day)) existing.days.push(day);
    } else {
      groups.set(key, {
        displayName: rawNote,
        categoryId: tx.categoryId,
        months: new Set([tx.monthKey]),
        amounts: [tx.amount],
        days: Number.isFinite(day) ? [day] : [],
      });
    }
  }

  const candidates: RecurringCandidate[] = [];
  for (const [key, g] of groups.entries()) {
    if (g.months.size < 3 || g.amounts.length < 3) continue;
    const sortedAmts = [...g.amounts].sort((a, b) => a - b);
    const median = sortedAmts[Math.floor(sortedAmts.length / 2)];
    if (median <= 0) continue;

    // Require amounts within ±25% of median for stability
    const withinBand = sortedAmts.every(
      (amt) => Math.abs(amt - median) / median <= 0.25,
    );
    if (!withinBand) continue;

    const minDay = g.days.length > 0 ? Math.min(...g.days) : 1;
    const maxDay = g.days.length > 0 ? Math.max(...g.days) : 28;
    candidates.push({
      id: key,
      name: g.displayName,
      categoryId: g.categoryId,
      medianAmount: Math.round(median),
      typicalStartDay: minDay,
      typicalEndDay: maxDay,
      monthsCount: g.months.size,
    });
  }

  return candidates.sort((a, b) => b.monthsCount - a.monthsCount);
}

export function computeSmartInsights(params: {
  currentMonthKey: string;
  monthTransactions: Transaction[];
  allTransactions: Transaction[];
  categoriesMap: Map<string, ExpenseCategory>;
  bills: RecurringBill[];
  categoryBudgets?: Record<string, number>;
  carryOverEnabled?: boolean;
  monthIncome?: number;
  monthSavingsWithdrawn?: number;
  exchangeRates?: Record<string, number>;
  exchangeRateUpdatedAt?: Record<string, string>;
  currencySymbol: string;
  privacyMode: boolean;
  now?: Date;
}): SmartInsight[] {
  const {
    currentMonthKey,
    monthTransactions,
    allTransactions,
    categoriesMap,
    bills,
    categoryBudgets = {},
    carryOverEnabled = false,
    monthIncome,
    monthSavingsWithdrawn = 0,
    exchangeRates = {},
    exchangeRateUpdatedAt = {},
    currencySymbol,
    privacyMode,
    now = new Date(),
  } = params;

  const insights: SmartInsight[] = [];
  const mask = (amt: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amt, currencySymbol);

  const isCurrentRealMonth = currentMonthKey === getCurrentMonthKey(now);
  const [yStr, mStr] = currentMonthKey.split('-');
  const totalDaysInMonth = new Date(Number(yStr), Number(mStr), 0).getDate();

  // 0. Data Quality: Expenses recorded without any monthly income / funds
  let totalSpent = 0;
  let computedIncome = 0;
  let miscSpent = 0;
  let miscCount = 0;
  const currentCatTotals = new Map<string, number>();

  for (const tx of monthTransactions) {
    if (tx.type === 'income') {
      if (tx.paymentMethod !== SAVINGS_WITHDRAW_METHOD) {
        computedIncome += tx.amount;
      }
      continue;
    }
    if (tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    totalSpent += tx.amount;
    const catId = resolveExpenseCategoryId(tx.categoryId, categoriesMap);
    currentCatTotals.set(catId, (currentCatTotals.get(catId) ?? 0) + tx.amount);
    if (catId === MISC_CATEGORY.id) {
      miscSpent += tx.amount;
      miscCount += 1;
    }
  }

  const effectiveIncome = monthIncome ?? computedIncome;
  if (
    isCurrentRealMonth &&
    totalSpent >= 100 &&
    effectiveIncome <= 0 &&
    !carryOverEnabled &&
    monthSavingsWithdrawn <= 0
  ) {
    insights.push({
      id: 'data_quality_no_income',
      kind: 'data_quality',
      title: 'لم يُسجّل دخل لهذا الشهر بعد',
      detail: 'أضيفي المبلغ المستلم لتظهر نسب المتبقي والتوقع بدقة',
      evidence: `إجمالي المصروفات المسجلة ${mask(totalSpent)} بدون رصيد مستلم حتى الآن.`,
      tone: 'amber',
      action: {
        label: 'إضافة رصيد',
        type: 'add_income',
        targetId: 'income',
      },
    });
  }

  // 1. Predictive recurring bill due reminders
  const duePredictions = computeBillDuePredictions({
    bills,
    monthTransactions,
    historicalTransactions: allTransactions,
    currentMonthKey,
    todayDayOfMonth: now.getDate(),
  });

  const firstDue = Array.from(duePredictions.values())[0];
  if (firstDue) {
    const windowText =
      firstDue.typicalStartDay === firstDue.typicalEndDay
        ? `يوم ${firstDue.typicalStartDay}`
        : `بين يوم ${firstDue.typicalStartDay} و${firstDue.typicalEndDay}`;
    insights.push({
      id: `bill_due_${firstDue.billId}`,
      kind: 'bill_due',
      title: `تذكير: ${firstDue.billName}`,
      detail: `تعودتي تسجيلها ${windowText} في الشهور السابقة ولم تُسجل بعد`,
      evidence: `التاريخ اليوم ${now.getDate()} من الشهر ولم يظهر سجل دفع لهذا الالتزام.`,
      tone: 'amber',
      action: {
        label: 'سجليها الآن',
        type: 'pay_bill',
        targetId: firstDue.billId,
      },
    });
  }

  // 2. Budget Pace Alerts (budgetUsed% vs monthElapsed%)
  if (isCurrentRealMonth && now.getDate() >= 4) {
    const elapsedPct = (now.getDate() / Math.max(1, totalDaysInMonth)) * 100;
    let fastestPace: {
      catId: string;
      catName: string;
      usedPct: number;
      paceDelta: number;
      spent: number;
      budget: number;
    } | null = null;

    for (const [catId, spent] of currentCatTotals.entries()) {
      const budget = categoryBudgets[catId] ?? 0;
      if (budget <= 0) continue;
      const usedPct = (spent / budget) * 100;
      const paceDelta = usedPct - elapsedPct;
      if (
        paceDelta >= 20 &&
        usedPct < 100 &&
        (!fastestPace || paceDelta > fastestPace.paceDelta)
      ) {
        const cat = categoriesMap.get(catId) ?? MISC_CATEGORY;
        fastestPace = {
          catId,
          catName: cat.name,
          usedPct,
          paceDelta,
          spent,
          budget,
        };
      }
    }

    if (fastestPace) {
      insights.push({
        id: `budget_pace_${fastestPace.catId}`,
        kind: 'budget_pace',
        title: `وتيرة سريعة في ${fastestPace.catName}`,
        detail: `استُهلك ${Math.round(fastestPace.usedPct)}% من السقف خلال ${Math.round(elapsedPct)}% فقط من الشهر`,
        evidence: `أنفقتِ ${mask(fastestPace.spent)} من أصل سقف ${mask(fastestPace.budget)} في ${now.getDate()} يوماً فقط.`,
        tone: fastestPace.paceDelta >= 35 ? 'rose' : 'amber',
        action: {
          label: 'عرض السجل',
          type: 'filter_category',
          targetId: fastestPace.catId,
        },
      });
    }
  }

  // 3. Category vs 3-month historical average (same-period when viewing current month)
  const prior3Keys = new Set([
    shiftMonthKey(currentMonthKey, -1),
    shiftMonthKey(currentMonthKey, -2),
    shiftMonthKey(currentMonthKey, -3),
  ]);
  const maxDayCutoff = isCurrentRealMonth ? now.getDate() : undefined;

  const histCatMonths = new Map<string, Map<string, number>>();
  for (const tx of allTransactions) {
    if (!prior3Keys.has(tx.monthKey)) continue;
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    if (maxDayCutoff !== undefined) {
      const dayNum = Number(toLocalDateKey(tx.timestamp).split('-')[2]);
      if (dayNum > maxDayCutoff) continue;
    }
    const catId = resolveExpenseCategoryId(tx.categoryId, categoriesMap);
    let mMap = histCatMonths.get(catId);
    if (!mMap) {
      mMap = new Map();
      histCatMonths.set(catId, mMap);
    }
    mMap.set(tx.monthKey, (mMap.get(tx.monthKey) ?? 0) + tx.amount);
  }

  let topSpike: {
    catId: string;
    catName: string;
    pctAbove: number;
    curAmt: number;
    histAvg: number;
    monthCount: number;
  } | null = null;
  for (const [catId, curTotal] of currentCatTotals.entries()) {
    if (curTotal < 100) continue;
    const mMap = histCatMonths.get(catId);
    if (!mMap || mMap.size < 2) continue;
    const avg =
      Array.from(mMap.values()).reduce((s, v) => s + v, 0) / mMap.size;
    if (avg <= 0) continue;
    const pctAbove = Math.round(((curTotal - avg) / avg) * 100);
    if (pctAbove >= 20 && (!topSpike || pctAbove > topSpike.pctAbove)) {
      const cat = categoriesMap.get(catId) ?? MISC_CATEGORY;
      topSpike = {
        catId,
        catName: cat.name,
        pctAbove,
        curAmt: curTotal,
        histAvg: Math.round(avg),
        monthCount: mMap.size,
      };
    }
  }

  if (topSpike) {
    insights.push({
      id: 'category_spike',
      kind: 'category_spike',
      title: `ارتفاع في بند ${topSpike.catName}`,
      detail: `أعلى بـ ${topSpike.pctAbove}% من متوسط آخر ${topSpike.monthCount >= 3 ? '3' : 'شهرين'} شهور${isCurrentRealMonth ? ' (نفس الفترة)' : ''} (${mask(topSpike.curAmt)})`,
      evidence: `الصرف الحالي ${mask(topSpike.curAmt)} مقارنة بمتوسط ${mask(topSpike.histAvg)} في الشهور السابقة.`,
      tone: 'rose',
      action: {
        label: 'عرض السجل',
        type: 'filter_category',
        targetId: topSpike.catId,
      },
    });
  }

  // 4. Auto-detected recurring bill candidate
  const recurringCandidate = detectRecurringCandidates({
    allTransactions,
    bills,
    currentMonthKey,
  })[0];
  if (recurringCandidate) {
    insights.push({
      id: `recurring_candidate_${recurringCandidate.id}`,
      kind: 'recurring_candidate',
      title: `التزام متكرر مقترح: ${recurringCandidate.name}`,
      detail: `تكرر ${recurringCandidate.monthsCount} شهور بمبلغ ~${mask(recurringCandidate.medianAmount)}`,
      evidence: `ظهر في ${recurringCandidate.monthsCount} من آخر 4 شهور بمبالغ متقاربة (أيام ${recurringCandidate.typicalStartDay}–${recurringCandidate.typicalEndDay}).`,
      tone: 'teal',
      action: {
        label: 'إضافة كالتزام',
        type: 'add_recurring_bill',
        targetId: recurringCandidate.id,
        payload: {
          name: recurringCandidate.name,
          categoryId: recurringCandidate.categoryId,
          defaultAmount: recurringCandidate.medianAmount,
        },
      },
    });
  }

  // 5. Data quality: high misc share
  if (totalSpent >= 500 && miscCount >= 3 && miscSpent / totalSpent >= 0.25) {
    const miscPct = Math.round((miscSpent / totalSpent) * 100);
    insights.push({
      id: 'data_quality_high_misc',
      kind: 'data_quality',
      title: `بند الطوارئ والنثريات وصل لـ ${miscPct}%`,
      detail: 'نقل العمليات لبنودها المخصصة يساعد في دقة التحليل',
      evidence: `${miscCount} عمليات بإجمالي ${mask(miscSpent)} مسجلة في «طوارئ ونثريات».`,
      tone: 'amber',
      action: {
        label: 'مراجعة البنود',
        type: 'filter_category',
        targetId: MISC_CATEGORY.id,
      },
    });
  }

  // 6. Weekday spending rhythm over the last 90 days
  const ninetyDaysAgoMs = now.getTime() - 90 * 24 * 60 * 60 * 1000;
  const weekdayTotals = new Array<number>(7).fill(0);
  const weekdayDateSets = Array.from({ length: 7 }, () => new Set<string>());
  let recentTxCount = 0;

  for (const tx of allTransactions) {
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    const d = new Date(tx.timestamp);
    const ms = d.getTime();
    if (Number.isNaN(ms) || ms < ninetyDaysAgoMs || ms > now.getTime()) continue;
    const dayIdx = d.getDay();
    weekdayTotals[dayIdx] += tx.amount;
    weekdayDateSets[dayIdx].add(toLocalDateKey(tx.timestamp));
    recentTxCount += 1;
  }

  const distinctActiveDays = weekdayDateSets.reduce((acc, s) => acc + s.size, 0);
  if (recentTxCount >= 8 && distinctActiveDays >= 4) {
    let bestDayIdx = -1;
    let bestDayAvg = 0;
    for (let i = 0; i < 7; i++) {
      const daysCount = weekdayDateSets[i].size;
      if (daysCount === 0) continue;
      const avg = weekdayTotals[i] / daysCount;
      if (avg > bestDayAvg) {
        bestDayAvg = avg;
        bestDayIdx = i;
      }
    }

    if (bestDayIdx >= 0 && bestDayAvg > 0) {
      insights.push({
        id: 'weekday_rhythm',
        kind: 'weekday_rhythm',
        title: `إيقاع الأسبوع: يوم ${ARABIC_WEEKDAY_NAMES[bestDayIdx]}`,
        detail: `أعلى يوم صرف عندك بمتوسط ${mask(Math.round(bestDayAvg))}`,
        evidence: `محسوب من متوسط أيام ${ARABIC_WEEKDAY_NAMES[bestDayIdx]} النشطة خلال آخر 90 يوماً.`,
        tone: 'teal',
      });
    }
  }

  // 7. Stale FX rate alert
  const fxAlert = getStaleFxInsight(exchangeRates, exchangeRateUpdatedAt, now);
  if (fxAlert) {
    insights.push(fxAlert);
  }

  // 8. Offline Hijri seasonality notice
  const hijriNotice = getHijriSeasonNotice(now, allTransactions);
  if (hijriNotice) {
    insights.push(hijriNotice);
  }

  return insights.slice(0, 10);
}

export interface PredictedShoppingItem {
  note: string;
  categoryId: string;
  estimatedAmount: number;
  frequency: number;
}

export function computePredictedShoppingList(params: {
  allTransactions: Transaction[];
  categories: ExpenseCategory[];
  bills: RecurringBill[];
  now?: Date;
}): { items: PredictedShoppingItem[]; estimatedTotal: number } {
  const { allTransactions, categories, bills, now = new Date() } = params;
  const validCatIds = new Set(
    categories.map((c) => c.id).filter((id) => id !== SAVINGS_CATEGORY_ID),
  );
  const cutoffMs = now.getTime() - 60 * 24 * 60 * 60 * 1000;

  const grouped = new Map<
    string,
    { displayNote: string; categoryId: string; amounts: number[]; latestMs: number }
  >();

  for (const tx of allTransactions) {
    if (tx.type !== 'expense' || tx.categoryId === SAVINGS_CATEGORY_ID) continue;
    if (tx.recurringBillId || bills.some((b) => isTransactionMatchingBill(tx, b))) {
      continue;
    }
    const ms = new Date(tx.timestamp).getTime();
    if (Number.isNaN(ms) || ms < cutoffMs || ms > now.getTime()) continue;
    const rawNote = tx.note.trim();
    const norm = normalizeArabicText(rawNote);
    if (norm.length < 2) continue;
    const catId =
      tx.categoryId && validCatIds.has(tx.categoryId)
        ? tx.categoryId
        : MISC_CATEGORY.id;

    const existing = grouped.get(norm);
    if (existing) {
      existing.amounts.push(tx.amount);
      if (ms > existing.latestMs) {
        existing.latestMs = ms;
        existing.displayNote = rawNote;
        existing.categoryId = catId;
      }
    } else {
      grouped.set(norm, {
        displayNote: rawNote,
        categoryId: catId,
        amounts: [tx.amount],
        latestMs: ms,
      });
    }
  }

  const items: PredictedShoppingItem[] = Array.from(grouped.values())
    .filter((g) => g.amounts.length >= 2)
    .sort((a, b) => {
      if (b.amounts.length !== a.amounts.length) {
        return b.amounts.length - a.amounts.length;
      }
      return b.latestMs - a.latestMs;
    })
    .slice(0, 5)
    .map((g) => {
      const avg = g.amounts.reduce((s, v) => s + v, 0) / g.amounts.length;
      return {
        note: g.displayNote,
        categoryId: g.categoryId,
        estimatedAmount: Math.round(avg),
        frequency: g.amounts.length,
      };
    });

  const estimatedTotal = items.reduce((s, it) => s + it.estimatedAmount, 0);
  return { items, estimatedTotal };
}

export function computeMonthlyAverageFxRates(
  monthTransactions: Transaction[],
): Array<{ currency: string; avgRate: number; count: number }> {
  const buckets = new Map<string, { weightedTotal: number; foreignTotal: number; count: number }>();
  for (const tx of monthTransactions) {
    if (!tx.foreignCurrency || !tx.foreignAmount || !tx.exchangeRate) continue;
    const prev = buckets.get(tx.foreignCurrency);
    if (prev) {
      prev.weightedTotal += tx.amount;
      prev.foreignTotal += tx.foreignAmount;
      prev.count += 1;
    } else {
      buckets.set(tx.foreignCurrency, {
        weightedTotal: tx.amount,
        foreignTotal: tx.foreignAmount,
        count: 1,
      });
    }
  }

  return Array.from(buckets.entries()).map(([currency, b]) => ({
    currency,
    avgRate:
      b.foreignTotal > 0
        ? Math.round((b.weightedTotal / b.foreignTotal) * 100) / 100
        : 0,
    count: b.count,
  }));
}
