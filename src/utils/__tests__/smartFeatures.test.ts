import { describe, expect, it } from 'vitest';
import {
  SAVINGS_WITHDRAW_METHOD,
  DEFAULT_CATEGORIES,
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
} from '../../constants/categories';
import type { RecurringBill, Transaction } from '../../db/database';
import { buildExpenseClassifier } from '../classifier';
import {
  normalizeEgyptianSpokenText,
  parseEgyptianExpenseText,
} from '../egyptianParser';
import { generateWeeklyWhatsAppSummary } from '../format';
import {
  checkAmountAnomaly,
  checkDuplicateExpense,
  checkFxRateDrift,
} from '../guards';
import {
  computeAdaptiveReminderHour,
  computeBillDuePredictions,
  computeGoalEta,
  computeMonthCloseChecklist,
  computeMonthlyAverageFxRates,
  computePredictedShoppingList,
  computeSixMonthTrend,
  computeSmartInsights,
  computeSuggestedCategoryBudgets,
  detectRecurringCandidates,
  getStaleFxInsight,
} from '../insights';
import { evaluateNaturalLanguageQuery } from '../naturalSearch';
import {
  computeBillPaymentStatuses,
  computeEndOfMonthForecast,
  computeSafeToSpend,
  estimateRemainingBills,
} from '../summary';
import { getCurrencyByCode } from '../../constants/currencies';

const SAMPLE_BILLS: RecurringBill[] = [
  { id: 'bill_internet', name: 'نت أرضي', categoryId: 'bills', defaultAmount: 300 },
  { id: 'bill_lessons', name: 'دروس الأولاد', categoryId: 'kids_edu' },
];

describe('Safe-to-Spend & Fixed vs Variable End-of-Month Forecast', () => {
  it('estimates unpaid bills using defaultAmount and historical average fallback', () => {
    const monthTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 300,
        categoryId: 'bills',
        recurringBillId: 'bill_internet',
        note: 'نت أرضي',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];
    const historyTxs: Transaction[] = [
      {
        id: 10,
        type: 'expense',
        amount: 600,
        categoryId: 'kids_edu',
        recurringBillId: 'bill_lessons',
        note: 'دروس الأولاد',
        timestamp: '2026-11-05T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 11,
        type: 'expense',
        amount: 600,
        categoryId: 'kids_edu',
        recurringBillId: 'bill_lessons',
        note: 'دروس الأولاد',
        timestamp: '2026-10-05T10:00:00.000Z',
        monthKey: '2026-10',
      },
    ];

    const est = estimateRemainingBills({
      bills: SAMPLE_BILLS,
      monthTransactions: monthTxs,
      historicalTransactions: historyTxs,
    });

    expect(est.unpaidCount).toBe(1);
    expect(est.estimatedTotal).toBe(600);
    expect(est.hasEstimatedFromHistory).toBe(true);

    // Remaining = 3000, unpaid = 600, 16 days left in Dec (Dec 16..31) -> 2400 / 16 = 150
    const safe = computeSafeToSpend({
      monthKey: '2026-12',
      remaining: 3000,
      unpaidBillsCount: est.unpaidCount,
      estimatedRemainingBills: est.estimatedTotal,
      now: new Date(2026, 11, 16),
    });
    expect(safe.status).toBe('ok');
    expect(safe.remainingDaysInMonth).toBe(16);
    expect(safe.safeDailyAmount).toBe(150);
  });

  it('separates fixed recurring bills from variable daily burn rate in forecast', () => {
    const monthTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 2000,
        categoryId: 'kids_edu',
        recurringBillId: 'bill_lessons',
        note: 'دروس الأولاد',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'expense',
        amount: 1000,
        categoryId: 'veg_fruit',
        note: 'سوق',
        timestamp: '2026-12-05T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    // Day 10 of 31: variableSpent = 1000 -> 100/day, remainingDaysAfterToday = 21 -> futureVar = 2100
    // remaining = 3500, unpaidBills = 300 -> projectedEndBalance = 3500 - 300 - 2100 = 1100
    const forecast = computeEndOfMonthForecast({
      monthKey: '2026-12',
      monthTransactions: monthTxs,
      bills: SAMPLE_BILLS,
      remaining: 3500,
      estimatedRemainingBills: 300,
      now: new Date(2026, 11, 10),
    });

    expect(forecast.status).toBe('surplus');
    expect(forecast.fixedSpent).toBe(2000);
    expect(forecast.variableSpent).toBe(1000);
    expect(forecast.variableDailyRate).toBe(100);
    expect(forecast.projectedEndBalance).toBe(1100);
  });

  it('detects projected shortfall and recommends daily savings', () => {
    const monthTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 2000,
        categoryId: 'veg_fruit',
        note: 'سوق',
        timestamp: '2026-12-05T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];
    // Day 10 of 31 -> 200/day, remainingDaysAfterToday = 21 -> futureVar = 4200
    // remaining = 2000 -> projected = 2000 - 0 - 4200 = -2200
    const forecast = computeEndOfMonthForecast({
      monthKey: '2026-12',
      monthTransactions: monthTxs,
      bills: [],
      remaining: 2000,
      estimatedRemainingBills: 0,
      now: new Date(2026, 11, 10),
    });
    expect(forecast.status).toBe('shortfall');
    expect(forecast.projectedEndBalance).toBe(-2200);
    expect(forecast.daysUntilZero).toBe(10);
    expect(forecast.recommendedDailySaving).toBeGreaterThan(0);
  });
});

describe('6-Month Trend & Smart Insights', () => {
  it('computes 6-month trend bars and bill-due prediction', () => {
    const allTxs: Transaction[] = [
      {
        id: 1,
        type: 'income',
        amount: 5000,
        paymentMethod: 'كاش (نقدي)',
        note: 'راتب',
        timestamp: '2026-10-01T09:00:00.000Z',
        monthKey: '2026-10',
      },
      {
        id: 2,
        type: 'expense',
        amount: 250,
        categoryId: 'bills',
        recurringBillId: 'bill_internet',
        note: 'نت أرضي',
        timestamp: '2026-10-05T12:00:00.000Z',
        monthKey: '2026-10',
      },
      {
        id: 3,
        type: 'expense',
        amount: 250,
        categoryId: 'bills',
        recurringBillId: 'bill_internet',
        note: 'نت أرضي',
        timestamp: '2026-11-07T12:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 4,
        type: 'expense',
        amount: 500,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'تحويش',
        timestamp: '2026-12-01T12:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const trend = computeSixMonthTrend(allTxs, '2026-12');
    expect(trend).toHaveLength(6);
    expect(trend[3].income).toBe(5000);
    expect(trend[3].spent).toBe(250);
    expect(trend[5].saved).toBe(500);
    expect(trend[5].spent).toBe(0);

    const due = computeBillDuePredictions({
      bills: SAMPLE_BILLS,
      monthTransactions: [],
      historicalTransactions: allTxs,
      currentMonthKey: '2026-12',
      todayDayOfMonth: 9,
    });
    expect(due.has('bill_internet')).toBe(true);

    const categoriesMap = new Map(DEFAULT_CATEGORIES.map((c) => [c.id, c]));
    const insights = computeSmartInsights({
      currentMonthKey: '2026-12',
      monthTransactions: [],
      allTransactions: allTxs,
      categoriesMap,
      bills: SAMPLE_BILLS,
      currencySymbol: 'ج.م',
      privacyMode: false,
      now: new Date(2026, 11, 9),
    });
    expect(insights.some((i) => i.kind === 'bill_due')).toBe(true);
  });
});

describe('Local Self-Learning Classifier & Guards', () => {
  it('classifies Egyptian dialect keywords and learns personal habits', () => {
    const history: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 120,
        categoryId: 'groceries',
        note: 'أبو مازن',
        timestamp: '2026-12-01T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'expense',
        amount: 95,
        categoryId: 'groceries',
        note: 'أبو مازن',
        timestamp: '2026-12-03T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const classifier = buildExpenseClassifier(history, DEFAULT_CATEGORIES);
    expect(classifier.predict('أبو مازن')?.categoryId).toBe('groceries');
    expect(classifier.predict('أبو مازن')?.source).toBe('history');
    expect(classifier.predict('فرخة وبانيه')?.categoryId).toBe('meat_poultry');
    expect(classifier.predict('توك توك ومواصلات')?.categoryId).toBe('transport');
    expect(classifier.predict('ملزمة ومستر محمود')?.categoryId).toBe('kids_edu');
  });

  it('triggers duplicate warning within 10 minutes and 5x median anomaly guard', () => {
    const baseTime = '2026-12-06T10:00:00.000Z';
    const recent: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 150,
        categoryId: 'groceries',
        note: 'لبن وزبادي',
        timestamp: '2026-12-06T09:56:00.000Z',
        monthKey: '2026-12',
      },
      ...Array.from({ length: 5 }, (_, idx) => ({
        id: 10 + idx,
        type: 'expense' as const,
        amount: 40 + idx * 5, // median = 50
        categoryId: 'bakery',
        note: 'عيش',
        timestamp: '2026-12-01T08:00:00.000Z',
        monthKey: '2026-12',
      })),
    ];

    const dup = checkDuplicateExpense({
      amount: 150,
      categoryId: 'groceries',
      timestampIso: baseTime,
      recentTransactions: recent,
    });
    expect(dup).not.toBeNull();
    expect(dup?.minutesAgo).toBe(4);

    const anomaly = checkAmountAnomaly({
      amount: 500,
      categoryId: 'bakery',
      historicalTransactions: recent,
    });
    expect(anomaly).not.toBeNull();
    expect(anomaly?.medianAmount).toBe(50);
    expect(anomaly?.ratio).toBe(10);

    // Should NOT trigger on MISC or SAVINGS
    expect(
      checkAmountAnomaly({
        amount: 5000,
        categoryId: MISC_CATEGORY.id,
        historicalTransactions: recent,
      }),
    ).toBeNull();
  });
});

describe('Egyptian Smart Parser (Text & Speech)', () => {
  const classifier = buildExpenseClassifier([], DEFAULT_CATEGORIES);

  it('parses multi-item Egyptian sentence without splitting "طماطم وخيار"', () => {
    const items = parseEgyptianExpenseText({
      rawText: 'جبت فرخة بـ 220 وطماطم وخيار بـ 55 وتوك توك بـ 20',
      categories: DEFAULT_CATEGORIES,
      classifier,
    });

    expect(items).toHaveLength(3);
    expect(items[0]).toMatchObject({
      note: 'فرخة',
      amount: 220,
      categoryId: 'meat_poultry',
    });
    expect(items[1]).toMatchObject({
      note: 'طماطم وخيار',
      amount: 55,
      categoryId: 'veg_fruit',
    });
    expect(items[2]).toMatchObject({
      note: 'توك توك',
      amount: 20,
      categoryId: 'transport',
    });
  });

  it('converts spoken Egyptian number words and handles quantities', () => {
    expect(normalizeEgyptianSpokenText('فرخة ب ميتين وعشرين')).toContain('220');
    expect(normalizeEgyptianSpokenText('درس ب ألف ونص')).toContain('1500');

    const items = parseEgyptianExpenseText({
      rawText: 'جبت 2 كيلو طماطم بـ خمسين جنيه وعيش بـ عشرة ونص',
      categories: DEFAULT_CATEGORIES,
      classifier,
    });
    expect(items).toHaveLength(2);
    expect(items[0].amount).toBe(50);
    expect(items[0].categoryId).toBe('veg_fruit');
    expect(items[1].amount).toBe(10.5);
    expect(items[1].categoryId).toBe('bakery');
  });

  it('extracts relative dates, inline FX conversion, and recurring bills', () => {
    const now = new Date('2026-12-06T12:00:00.000Z');
    const items = parseEgyptianExpenseText({
      rawText: '35 خضار امبارح، 100 ريال بسعر 13.5 هدية، نت 250',
      categories: DEFAULT_CATEGORIES,
      classifier,
      recurringBills: SAMPLE_BILLS,
      now,
    });

    expect(items).toHaveLength(3);
    expect(items[0].amount).toBe(35);
    expect(items[0].dateLabel).toBe('أمس');
    expect(items[0].timestampIso?.slice(0, 10)).toBe('2026-12-05');

    expect(items[1].foreignAmount).toBe(100);
    expect(items[1].foreignCurrency).toBe('SAR');
    expect(items[1].exchangeRate).toBe(13.5);
    expect(items[1].amount).toBe(1350);

    expect(items[2].amount).toBe(250);
    expect(items[2].recurringBillId).toBe('bill_internet');
    expect(items[2].categoryId).toBe('bills');
  });
});

describe('Natural Search, Custom Rules, p75 Budgets, Goal ETA & Checklist', () => {
  const categoriesMap = new Map(DEFAULT_CATEGORIES.map((c) => [c.id, c]));

  it('answers natural-language Arabic questions across months', () => {
    const txs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 220,
        categoryId: 'meat_poultry',
        note: 'فرخة وبانيه',
        timestamp: '2026-11-12T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 2,
        type: 'expense',
        amount: 180,
        categoryId: 'meat_poultry',
        note: 'فراخ مشوية',
        timestamp: '2026-11-20T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 3,
        type: 'expense',
        amount: 100,
        categoryId: 'meat_poultry',
        note: 'فرخة',
        timestamp: '2026-12-02T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const ans = evaluateNaturalLanguageQuery({
      rawQuery: 'صرفنا كام على الفراخ الشهر اللي فات؟',
      allTransactions: txs,
      categories: DEFAULT_CATEGORIES,
      categoriesMap,
      currentMonthKey: '2026-12',
    });

    expect(ans).not.toBeNull();
    expect(ans?.periodLabel).toBe('الشهر السابق');
    expect(ans?.totalSpent).toBe(400);
    expect(ans?.count).toBe(2);
  });

  it('applies explicit user rules with explanation reason', () => {
    const classifier = buildExpenseClassifier([], DEFAULT_CATEGORIES, [
      { id: 'r1', keyword: 'كارفور', categoryId: 'groceries' },
    ]);
    const pred = classifier.predict('طلبات من كارفور');
    expect(pred?.categoryId).toBe('groceries');
    expect(pred?.source).toBe('rule');
    expect(pred?.reason).toContain('كارفور');
  });

  it('computes p75 budgets, adaptive reminder hour, goal ETA, stale FX, and checklist', () => {
    const txs: Transaction[] = [
      ...Array.from({ length: 10 }, (_, idx) => ({
        id: idx + 1,
        type: 'expense' as const,
        amount: 400 + (idx % 3) * 100,
        categoryId: 'groceries',
        note: 'بقالة',
        timestamp: `2026-${idx < 5 ? '10' : '11'}-05T20:00:00.000Z`,
        monthKey: idx < 5 ? '2026-10' : '2026-11',
      })),
      {
        id: 20,
        type: 'expense',
        amount: 1000,
        categoryId: SAVINGS_CATEGORY_ID,
        note: 'تحويش',
        timestamp: '2026-11-10T20:00:00.000Z',
        monthKey: '2026-11',
      },
    ];

    const budgets = computeSuggestedCategoryBudgets(txs, DEFAULT_CATEGORIES, '2026-12');
    expect(budgets.groceries).toBeGreaterThanOrEqual(2000);

    const adaptiveHour = computeAdaptiveReminderHour(txs);
    expect(adaptiveHour).toBe(new Date('2026-10-05T20:00:00.000Z').getHours());

    const eta = computeGoalEta({
      savingsGoal: { title: 'العيد', targetAmount: 3000 },
      savingsBalance: 1000,
      allTransactions: txs,
      currentMonthKey: '2026-12',
    });
    expect(eta?.weeksToGoal).toBe(9);

    const stale = getStaleFxInsight(
      { 'SAR->EGP': 13.5 },
      { 'SAR->EGP': '2026-10-01T10:00:00.000Z' },
      new Date('2026-12-06T10:00:00.000Z'),
    );
    expect(stale?.kind).toBe('fx_stale');

    const checklist = computeMonthCloseChecklist({
      currentMonthKey: '2026-12',
      bills: SAMPLE_BILLS,
      monthTransactions: [],
      monthSavingsAdded: 0,
      lastBackupAt: null,
      now: new Date(2026, 11, 29),
    });
    expect(checklist.shouldShow).toBe(true);
    expect(checklist.allBillsPaid).toBe(false);
    expect(checklist.hasSavingsThisMonth).toBe(false);
    expect(checklist.hasBackupThisMonth).toBe(false);
  });

  it('builds predicted shopping list, weekly WhatsApp report, and insight actions', () => {
    const now = new Date('2026-12-06T12:00:00.000Z');
    const txs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 60,
        categoryId: 'veg_fruit',
        note: 'طماطم وخيار',
        timestamp: '2026-12-04T10:00:00.000Z',
        monthKey: '2026-12',
      },
      {
        id: 2,
        type: 'expense',
        amount: 80,
        categoryId: 'veg_fruit',
        note: 'طماطم وخيار',
        timestamp: '2026-11-28T10:00:00.000Z',
        monthKey: '2026-11',
      },
      {
        id: 3,
        type: 'expense',
        amount: 1350,
        foreignAmount: 100,
        foreignCurrency: 'SAR',
        exchangeRate: 13.5,
        categoryId: 'misc',
        note: 'هدية',
        timestamp: '2026-12-05T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    const shopping = computePredictedShoppingList({
      allTransactions: txs,
      categories: DEFAULT_CATEGORIES,
      bills: SAMPLE_BILLS,
      now,
    });
    expect(shopping.items).toHaveLength(1);
    expect(shopping.items[0].note).toBe('طماطم وخيار');
    expect(shopping.items[0].estimatedAmount).toBe(70);
    expect(shopping.estimatedTotal).toBe(70);

    const avgFx = computeMonthlyAverageFxRates(txs);
    expect(avgFx).toEqual([{ currency: 'SAR', avgRate: 13.5, count: 1 }]);

    const weeklyReport = generateWeeklyWhatsAppSummary({
      transactions: txs,
      categoriesMap,
      savingsCategoryId: SAVINGS_CATEGORY_ID,
      savingsWithdrawMethod: SAVINGS_WITHDRAW_METHOD,
      miscCategory: MISC_CATEGORY,
      currencySymbol: 'ج.م',
      now,
    });
    expect(weeklyReport).toContain('ملخص الأسبوع (آخر 7 أيام)');
    expect(weeklyReport).toContain('1,410 ج.م');
  });

  it('detects budget pace alerts, recurring candidates, data quality, FX drift, fuzzy typos, and income parsing', () => {
    const now = new Date(2026, 11, 6, 12, 0, 0);
    // 20% elapsed of Dec (day 6/31), 70% used of groceries budget (1400/2000) -> paceDelta ~ 50
    const monthTxs: Transaction[] = [
      {
        id: 1,
        type: 'expense',
        amount: 1400,
        categoryId: 'groceries',
        note: 'سوبر ماركت',
        timestamp: '2026-12-03T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];
    const allTxs: Transaction[] = [
      ...monthTxs,
      {
        id: 2,
        type: 'expense',
        amount: 200,
        categoryId: 'home_supplies',
        note: 'اشتراك الجيم',
        timestamp: '2026-09-10T10:00:00.000Z',
        monthKey: '2026-09',
      },
      {
        id: 3,
        type: 'expense',
        amount: 210,
        categoryId: 'home_supplies',
        note: 'اشتراك الجيم',
        timestamp: '2026-10-11T10:00:00.000Z',
        monthKey: '2026-10',
      },
      {
        id: 4,
        type: 'expense',
        amount: 205,
        categoryId: 'home_supplies',
        note: 'اشتراك الجيم',
        timestamp: '2026-11-12T10:00:00.000Z',
        monthKey: '2026-11',
      },
    ];

    const candidates = detectRecurringCandidates({
      allTransactions: allTxs,
      bills: SAMPLE_BILLS,
      currentMonthKey: '2026-12',
    });
    expect(candidates).toHaveLength(1);
    expect(candidates[0].name).toBe('اشتراك الجيم');
    expect(candidates[0].medianAmount).toBe(205);

    const insights = computeSmartInsights({
      currentMonthKey: '2026-12',
      monthTransactions: monthTxs,
      allTransactions: allTxs,
      categoriesMap,
      bills: SAMPLE_BILLS,
      categoryBudgets: { groceries: 2000 },
      carryOverEnabled: false,
      monthIncome: 0,
      currencySymbol: 'ج.م',
      privacyMode: false,
      now,
    });
    expect(insights.some((i) => i.kind === 'data_quality')).toBe(true);
    expect(insights.some((i) => i.kind === 'budget_pace')).toBe(true);

    // FX drift guard (>15%)
    const drift = checkFxRateDrift({
      foreignCurrency: 'SAR',
      primaryCurrencyCode: 'EGP',
      exchangeRate: 135,
      savedRates: { 'SAR->EGP': 13.5 },
    });
    expect(drift).not.toBeNull();
    expect(drift?.diffPercent).toBeGreaterThan(15);

    // Fuzzy Levenshtein typo fallback
    const classifier = buildExpenseClassifier([], DEFAULT_CATEGORIES);
    expect(classifier.predict('طماطم')?.categoryId).toBe('veg_fruit');
    expect(classifier.predict('فراخ')?.categoryId).toBe('meat_poultry');
    expect(classifier.predict('صدلية')?.categoryId).toBe('health'); // missing 'ي'

    // Income parsing in Egyptian quick parser
    const parsed = parseEgyptianExpenseText({
      rawText: 'استلمت 5000 إنستاباي وصرفت 50 عيش',
      categories: DEFAULT_CATEGORIES,
      classifier,
    });
    expect(parsed).toHaveLength(2);
    expect(parsed[0]).toMatchObject({
      type: 'income',
      amount: 5000,
      paymentMethod: 'إنستاباي (InstaPay)',
    });
    expect(parsed[1]).toMatchObject({
      type: 'expense',
      amount: 50,
      categoryId: 'bakery',
    });
  });

  it('handles partial bill payments, strict recurringBillId matching, EUR currency, and natural query IDs', () => {
    const bills: RecurringBill[] = [
      { id: 'bill_rent', name: 'إيجار', categoryId: 'bills', defaultAmount: 1000 },
      { id: 'bill_net', name: 'نت', categoryId: 'bills', defaultAmount: 300 },
    ];
    const txs: Transaction[] = [
      {
        id: 11,
        type: 'expense',
        amount: 600,
        categoryId: 'bills',
        recurringBillId: 'bill_rent',
        note: 'دفعة من الإيجار والنت',
        timestamp: '2026-12-03T10:00:00.000Z',
        monthKey: '2026-12',
      },
    ];

    // Strict recurringBillId: bill_rent has partial payment (600 paid, 400 remaining),
    // and bill_net does NOT falsely match tx #11 even though the note mentions "نت"!
    const statuses = computeBillPaymentStatuses({ bills, monthTransactions: txs });
    expect(statuses[0].status).toBe('partial');
    expect(statuses[0].remainingAmount).toBe(400);
    expect(statuses[1].status).toBe('unpaid');
    expect(statuses[1].remainingAmount).toBe(300);

    const remainingEstimate = estimateRemainingBills({
      bills,
      monthTransactions: txs,
    });
    expect(remainingEstimate.unpaidCount).toBe(2);
    expect(remainingEstimate.estimatedTotal).toBe(700);

    // EUR currency supported in both parser and currencies lookup
    const eurOpt = getCurrencyByCode('EUR');
    expect(eurOpt.code).toBe('EUR');
    expect(eurOpt.symbol).toBe('€');

    // Natural search returns exact matchedTransactionIds
    const ans = evaluateNaturalLanguageQuery({
      rawQuery: 'صرفنا كام على الإيجار الشهر ده؟',
      allTransactions: txs,
      categories: DEFAULT_CATEGORIES,
      categoriesMap: new Map(DEFAULT_CATEGORIES.map((c) => [c.id, c])),
      currentMonthKey: '2026-12',
    });
    expect(ans?.matchedTransactionIds).toEqual([11]);
  });
});
