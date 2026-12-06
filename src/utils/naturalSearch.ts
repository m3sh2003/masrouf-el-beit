import {
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';
import type { Transaction } from '../db/database';
import type { ExpenseClassifier } from './classifier';
import {
  getCurrentMonthKey,
  normalizeArabicText,
  shiftMonthKey,
} from './format';
import { resolveExpenseCategoryId } from './summary';

export interface NaturalQueryAnswer {
  query: string;
  topicLabel: string;
  periodLabel: string;
  totalSpent: number;
  count: number;
  matchedTransactionIds: number[];
  previousTotal: number | null;
  filterMode: 'category' | 'keyword' | 'all';
}

const QUESTION_TRIGGERS = [
  'صرفنا كام',
  'دفعت كام',
  'صرفت كام',
  'اتصرف كام',
  'كام على',
  'كام علي',
  'كام في',
  'اجمالي',
  'مجموع',
  'مصاريف',
  'كم صرفنا',
  'كم دفعت',
];

type QueryRange =
  | 'this_month'
  | 'last_month'
  | 'last_3_months'
  | 'last_6_months'
  | 'this_year'
  | 'all_time';

function getMonthKeysForRange(
  range: QueryRange,
  currentMonthKey: string,
): Set<string> | null {
  if (range === 'all_time') return null;
  if (range === 'this_month') return new Set([currentMonthKey]);
  if (range === 'last_month') return new Set([shiftMonthKey(currentMonthKey, -1)]);
  if (range === 'last_3_months') {
    return new Set([
      currentMonthKey,
      shiftMonthKey(currentMonthKey, -1),
      shiftMonthKey(currentMonthKey, -2),
    ]);
  }
  if (range === 'last_6_months') {
    const keys = new Set<string>();
    for (let d = 0; d > -6; d--) keys.add(shiftMonthKey(currentMonthKey, d));
    return keys;
  }
  // this_year
  const yearPrefix = currentMonthKey.slice(0, 4);
  const set = new Set<string>();
  for (let m = 1; m <= 12; m++) {
    set.add(`${yearPrefix}-${String(m).padStart(2, '0')}`);
  }
  return set;
}

export function evaluateNaturalLanguageQuery(params: {
  rawQuery: string;
  allTransactions: Transaction[];
  categories: ExpenseCategory[];
  categoriesMap: Map<string, ExpenseCategory>;
  classifier?: ExpenseClassifier;
  currentMonthKey?: string;
}): NaturalQueryAnswer | null {
  const {
    rawQuery,
    allTransactions,
    categories,
    categoriesMap,
    classifier,
    currentMonthKey = getCurrentMonthKey(),
  } = params;

  const norm = normalizeArabicText(rawQuery.replace(/[؟?]/g, ' '));
  if (!norm || norm.length < 4) return null;

  const looksLikeQuestion =
    rawQuery.includes('؟') ||
    rawQuery.includes('?') ||
    QUESTION_TRIGGERS.some((t) => norm.includes(normalizeArabicText(t)));

  if (!looksLikeQuestion) return null;

  // Detect period
  let range: QueryRange = 'this_month';
  let periodLabel = 'هذا الشهر';
  let remainingText = norm;

  const periodPatterns: Array<{
    regex: RegExp;
    range: QueryRange;
    label: string;
  }> = [
    {
      regex: /(?:الشهر اللي فات|الشهر الماضي|الشهر السابق|امس الشهر|الشهر الفايت)/g,
      range: 'last_month',
      label: 'الشهر السابق',
    },
    {
      regex: /(?:اخر 3 شهور|اخر ثلاث شهور|اخر ٣ شهور|3 شهور)/g,
      range: 'last_3_months',
      label: 'آخر 3 شهور',
    },
    {
      regex: /(?:اخر 6 شهور|اخر ست شهور|اخر ٦ شهور|6 شهور)/g,
      range: 'last_6_months',
      label: 'آخر 6 شهور',
    },
    {
      regex: /(?:السنه دي|هذه السنه|العام الحالي)/g,
      range: 'this_year',
      label: 'هذه السنة',
    },
    {
      regex: /(?:كل الشهور|طول الوقت|من البدايه|الاجمالي الكلي)/g,
      range: 'all_time',
      label: 'كل الشهور',
    },
    {
      regex: /(?:الشهر ده|هذا الشهر|الشهر الحالي)/g,
      range: 'this_month',
      label: 'هذا الشهر',
    },
  ];

  for (const p of periodPatterns) {
    if (p.regex.test(remainingText)) {
      range = p.range;
      periodLabel = p.label;
      remainingText = remainingText.replace(p.regex, ' ');
      break;
    }
  }

  // Strip question boilerplate to isolate the topic
  let topic = remainingText
    .replace(
      /(?:صرفنا|صرفت|دفعت|اتصرف|كم|كام|اجمالي|مجموع|مصاريف|مصروفات|مصروف|على|علي|في|من|عن|هو|هي|قد ايه)/g,
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim();

  // Strip leading "ال" from Arabic topic tokens for matching flexibility
  const stripAl = (w: string) => (w.startsWith('ال') && w.length > 3 ? w.slice(2) : w);
  const topicNoAl = topic
    .split(/\s+/)
    .map(stripAl)
    .join(' ')
    .trim();

  const targetMonths = getMonthKeysForRange(range, currentMonthKey);
  const prevMonths =
    range === 'this_month'
      ? new Set([shiftMonthKey(currentMonthKey, -1)])
      : range === 'last_month'
        ? new Set([shiftMonthKey(currentMonthKey, -2)])
        : null;

  const expenseTxs = allTransactions.filter(
    (tx) => tx.type === 'expense' && tx.categoryId !== SAVINGS_CATEGORY_ID,
  );

  let matchedCat: ExpenseCategory | undefined;
  if (topic) {
    // Direct category name match
    matchedCat = categories.find((c) => {
      if (c.id === SAVINGS_CATEGORY_ID) return false;
      const catNorm = normalizeArabicText(c.name);
      const catTokens = catNorm.split(/\s+/).map(stripAl);
      const topicTokens = topicNoAl.split(/\s+/).filter((t) => t.length >= 2);
      return (
        catNorm.includes(topic) ||
        (topicNoAl.length >= 3 && catNorm.includes(topicNoAl)) ||
        topicTokens.some((tt) => catTokens.includes(tt))
      );
    });
  }

  const filterByTopic = (
    txs: Transaction[],
  ): { list: Transaction[]; mode: 'category' | 'keyword' | 'all'; label: string } => {
    if (!topic) {
      return { list: txs, mode: 'all', label: 'كل المصاريف' };
    }
    if (matchedCat) {
      return {
        list: txs.filter(
          (tx) => resolveExpenseCategoryId(tx.categoryId, categoriesMap) === matchedCat!.id,
        ),
        mode: 'category',
        label: matchedCat.name,
      };
    }

    // Try keyword match inside note (handling Arabic singular/plural like فراخ/فرخه)
    const noteMatches = txs.filter((tx) => {
      const noteNorm = normalizeArabicText(tx.note);
      if (noteNorm.includes(topic) || (topicNoAl.length >= 2 && noteNorm.includes(topicNoAl))) {
        return true;
      }
      if (topicNoAl === 'فراخ' && noteNorm.includes('فرخه')) return true;
      if (topicNoAl === 'فرخه' && noteNorm.includes('فراخ')) return true;
      return false;
    });

    if (noteMatches.length > 0) {
      return { list: noteMatches, mode: 'keyword', label: topic };
    }

    // Fallback to classifier prediction if keyword not literally in notes
    const pred = classifier?.predict(topic);
    if (pred) {
      const cat = categoriesMap.get(pred.categoryId);
      return {
        list: txs.filter(
          (tx) => resolveExpenseCategoryId(tx.categoryId, categoriesMap) === pred.categoryId,
        ),
        mode: 'category',
        label: cat?.name ?? topic,
      };
    }

    return { list: [], mode: 'keyword', label: topic };
  };

  const inPeriod = targetMonths
    ? expenseTxs.filter((tx) => targetMonths.has(tx.monthKey))
    : expenseTxs;
  const periodRes = filterByTopic(inPeriod);
  const totalSpent =
    Math.round(periodRes.list.reduce((sum, tx) => sum + tx.amount, 0) * 100) / 100;

  let previousTotal: number | null = null;
  if (prevMonths) {
    const inPrev = expenseTxs.filter((tx) => prevMonths.has(tx.monthKey));
    const prevRes = filterByTopic(inPrev);
    previousTotal =
      Math.round(prevRes.list.reduce((sum, tx) => sum + tx.amount, 0) * 100) / 100;
  }

  return {
    query: rawQuery,
    topicLabel: periodRes.label,
    periodLabel,
    totalSpent,
    count: periodRes.list.length,
    matchedTransactionIds: periodRes.list
      .map((t) => t.id)
      .filter((id): id is number => id !== undefined),
    previousTotal,
    filterMode: periodRes.mode,
  };
}
