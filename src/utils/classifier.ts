import {
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';
import type { Transaction, UserClassificationRule } from '../db/database';
import { normalizeArabicText } from './format';

export interface ClassificationPrediction {
  categoryId: string;
  source: 'rule' | 'history' | 'dictionary' | 'bayes';
  reason: string;
}

const EGYPTIAN_KEYWORD_RULES: Array<{ categoryId: string; keywords: string[] }> = [
  {
    categoryId: 'meat_poultry',
    keywords: [
      'فراخ',
      'فرخه',
      'بانيه',
      'وراك',
      'صدور',
      'شيش طاووق',
      'لحمه',
      'لحوم',
      'مفروم',
      'كبده',
      'سجق',
      'كفته',
      'جزار',
      'جزاره',
      'سمك',
      'جمبري',
      'بيض',
      'كرتونه بيض',
      'بطه',
      'حمام',
      'رنجه',
      'فسيخ',
      'كاليماري',
      'بوفتيك',
    ],
  },
  {
    categoryId: 'veg_fruit',
    keywords: [
      'طماطم',
      'قوطه',
      'بطاطس',
      'بصل',
      'توم',
      'ثوم',
      'خيار',
      'كوسه',
      'باذنجان',
      'بتنجان',
      'فلفل',
      'ملوخيه',
      'سبانخ',
      'باميه',
      'فاصوليا',
      'بسله',
      'جزر',
      'ليمون',
      'جرجير',
      'بقدونس',
      'شبت',
      'كسبره',
      'خضار',
      'خضره',
      'سوق',
      'فاكهه',
      'موز',
      'تفاح',
      'برتقال',
      'برتقان',
      'عنب',
      'مانجا',
      'مانجو',
      'بطيخ',
      'فراوله',
      'جوافه',
      'رمان',
      'بلح',
      'خوخ',
      'مشمش',
      'يوسفي',
      'كانتالوب',
    ],
  },
  {
    categoryId: 'groceries',
    keywords: [
      'بقاله',
      'سوبر ماركت',
      'لبن',
      'حليب',
      'زبادي',
      'جبنه',
      'جبن',
      'رومي',
      'شيدر',
      'زيت',
      'سمنه',
      'زبده',
      'سكر',
      'شاي',
      'قهوه',
      'نسكافيه',
      'رز',
      'ارز',
      'مكرونه',
      'دقيق',
      'عدس',
      'فول',
      'طعميه',
      'صلصه',
      'تونه',
      'حلاوه',
      'عسل',
      'مربي',
      'عصير',
      'بيبسي',
      'شيبسي',
      'بسكوت',
      'اندومي',
      'توابل',
      'ملح',
      'كمون',
      'خل',
      'طحينه',
      'لانشون',
      'بسطرمه',
    ],
  },
  {
    categoryId: 'bakery',
    keywords: [
      'عيش',
      'فينو',
      'فرن',
      'مخبز',
      'مخبوزات',
      'باتيه',
      'كرواسون',
      'بقسماط',
      'توست',
      'فطير',
      'رقاق',
      'جلاش',
      'قرص',
      'سميط',
      'كحك',
    ],
  },
  {
    categoryId: 'bills',
    keywords: [
      'فاتوره',
      'كهرباء',
      'كارت كهرباء',
      'ميه',
      'مياه',
      'غاز',
      'انبوبه',
      'نت',
      'نت ارضي',
      'انترنت',
      'وي',
      'فودافون',
      'اورنج',
      'اتصالات',
      'شحن',
      'باقه',
      'رصيد',
      'ايجار',
      'بواب',
      'تليفون',
    ],
  },
  {
    categoryId: 'kids_edu',
    keywords: [
      'درس',
      'دروس',
      'مستر',
      'ميس',
      'مس',
      'مدرسه',
      'حضانه',
      'ملزمه',
      'مذكره',
      'كراسه',
      'كشكول',
      'كتاب',
      'كتب',
      'اقلام',
      'قلم',
      'ادوات مدرسيه',
      'باص',
      'تمرين',
      'نادي',
      'جامعه',
      'كليه',
      'مصاريف الاولاد',
    ],
  },
  {
    categoryId: 'health',
    keywords: [
      'صيدليه',
      'دواء',
      'ادويه',
      'علاج',
      'برشام',
      'فيتامين',
      'مضاد',
      'كشف',
      'دكتور',
      'طبيب',
      'مستشفي',
      'عياده',
      'تحاليل',
      'معمل',
      'اشعه',
      'سونار',
      'اسنان',
      'نظاره',
    ],
  },
  {
    categoryId: 'transport',
    keywords: [
      'توك توك',
      'توكتوك',
      'ميكروباص',
      'مواصلات',
      'تاكسي',
      'اوبر',
      'كريم',
      'ديدي',
      'اندرايف',
      'مترو',
      'اتوبيس',
      'قطر',
      'قطار',
      'بنزين',
      'تفويل',
      'ركنه',
      'سايس',
      'توصيله',
      'مشوار',
    ],
  },
  {
    categoryId: 'home_supplies',
    keywords: [
      'منظفات',
      'مسحوق',
      'اريال',
      'برسيل',
      'تايد',
      'اوكسي',
      'صابون',
      'بريل',
      'فيري',
      'كلور',
      'ديتول',
      'معطر',
      'مناديل',
      'بامبرز',
      'حفاضات',
      'زباله',
      'لمبه',
      'سباك',
      'كهربائي',
      'نجار',
      'صيانه',
      'مواعين',
      'سلك',
      'اسفنج',
    ],
  },
  {
    categoryId: 'clothes',
    keywords: [
      'هدوم',
      'ملابس',
      'تيشيرت',
      'بنطلون',
      'فستان',
      'جيبه',
      'عبايه',
      'طرحه',
      'جاكيت',
      'جزمه',
      'كوتشي',
      'شوز',
      'شبشب',
      'شنطه',
      'شراب',
      'كوافير',
      'حلاق',
      'برفان',
      'عطر',
      'مكياج',
    ],
  },
  {
    categoryId: 'misc',
    keywords: [
      'طوارئ',
      'نثريات',
      'هديه',
      'مجامله',
      'نقطه',
      'صدقه',
      'تبرع',
      'زكاه',
      'فسحه',
      'خروجه',
      'كافيه',
      'دليفري',
      'مطعم',
    ],
  },
];

function tokenizeArabic(normalizedText: string): string[] {
  return normalizedText
    .replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 2) return 3;
  const prev = Array.from({ length: lb + 1 }, (_, i) => i);
  const curr = new Array<number>(lb + 1);
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= lb; j++) prev[j] = curr[j];
  }
  return prev[lb];
}

export interface ExpenseClassifier {
  predict: (note: string) => ClassificationPrediction | null;
}

export function buildExpenseClassifier(
  transactions: Transaction[],
  categories: ExpenseCategory[],
  userRules: UserClassificationRule[] = [],
): ExpenseClassifier {
  const validCatIds = new Set(
    categories
      .map((c) => c.id)
      .filter((id) => id !== SAVINGS_CATEGORY_ID),
  );

  const normalizedUserRules = userRules
    .filter((r) => validCatIds.has(r.categoryId))
    .map((r) => ({
      ...r,
      normKeyword: normalizeArabicText(r.keyword),
    }))
    .filter((r) => r.normKeyword.length >= 2)
    .sort((a, b) => b.normKeyword.length - a.normKeyword.length);

  // Layer 1: Exact normalized note -> best category (frequency + recency)
  const exactMap = new Map<string, Map<string, { count: number; latestMs: number }>>();
  // Layer 3: Naive Bayes token statistics
  const catDocCounts = new Map<string, number>();
  const catTokenCounts = new Map<string, Map<string, number>>();
  const catTotalTokens = new Map<string, number>();
  const vocab = new Set<string>();
  let totalDocs = 0;

  for (const tx of transactions) {
    if (tx.type !== 'expense' || !tx.categoryId) continue;
    if (!validCatIds.has(tx.categoryId)) continue;
    const norm = normalizeArabicText(tx.note || '');
    if (!norm) continue;

    const ms = new Date(tx.timestamp).getTime() || 0;
    let perCat = exactMap.get(norm);
    if (!perCat) {
      perCat = new Map();
      exactMap.set(norm, perCat);
    }
    const prev = perCat.get(tx.categoryId);
    if (prev) {
      prev.count += 1;
      if (ms > prev.latestMs) prev.latestMs = ms;
    } else {
      perCat.set(tx.categoryId, { count: 1, latestMs: ms });
    }

    const tokens = tokenizeArabic(norm);
    if (tokens.length === 0) continue;

    totalDocs += 1;
    catDocCounts.set(tx.categoryId, (catDocCounts.get(tx.categoryId) ?? 0) + 1);
    let tokenMap = catTokenCounts.get(tx.categoryId);
    if (!tokenMap) {
      tokenMap = new Map();
      catTokenCounts.set(tx.categoryId, tokenMap);
    }
    for (const tok of tokens) {
      vocab.add(tok);
      tokenMap.set(tok, (tokenMap.get(tok) ?? 0) + 1);
      catTotalTokens.set(
        tx.categoryId,
        (catTotalTokens.get(tx.categoryId) ?? 0) + 1,
      );
    }
  }

  // Normalized Egyptian dictionary entries
  const normalizedDict = EGYPTIAN_KEYWORD_RULES.filter((r) =>
    validCatIds.has(r.categoryId),
  ).map((rule) => ({
    categoryId: rule.categoryId,
    keywords: rule.keywords.map((k) => normalizeArabicText(k)),
  }));

  // Also index custom category names/subtitles dynamically
  const customRules = categories
    .filter((c) => c.id !== SAVINGS_CATEGORY_ID && validCatIds.has(c.id))
    .map((c) => ({
      categoryId: c.id,
      terms: [
        ...tokenizeArabic(normalizeArabicText(c.name)),
        ...tokenizeArabic(normalizeArabicText(c.subtitle)),
      ].filter((w) => w.length >= 3),
    }));

  const predict = (rawNote: string): ClassificationPrediction | null => {
    const norm = normalizeArabicText(rawNote);
    if (!norm) return null;

    // 0. Explicit user-defined rules (highest priority, transparent)
    for (const rule of normalizedUserRules) {
      if (norm.includes(rule.normKeyword)) {
        return {
          categoryId: rule.categoryId,
          source: 'rule',
          reason: `قاعدتك: «${rule.keyword}»`,
        };
      }
    }

    // 1. Exact user history match (or repeated personal habit)
    const exactCats = exactMap.get(norm);
    if (exactCats && exactCats.size > 0) {
      const sorted = Array.from(exactCats.entries()).sort((a, b) => {
        if (b[1].count !== a[1].count) return b[1].count - a[1].count;
        return b[1].latestMs - a[1].latestMs;
      });
      return {
        categoryId: sorted[0][0],
        source: 'history',
        reason: `متعلّم من سجلّك (${sorted[0][1].count}×)`,
      };
    }

    // 1b. Substring history match if the user used a known repeated label >= 2 times
    let bestHistSub: {
      categoryId: string;
      count: number;
      len: number;
      histNote: string;
    } | null = null;
    for (const [histNote, perCat] of exactMap.entries()) {
      if (histNote.length < 3) continue;
      if (!norm.includes(histNote)) continue;
      for (const [catId, meta] of perCat.entries()) {
        if (meta.count < 2) continue;
        if (
          !bestHistSub ||
          histNote.length > bestHistSub.len ||
          (histNote.length === bestHistSub.len && meta.count > bestHistSub.count)
        ) {
          bestHistSub = {
            categoryId: catId,
            count: meta.count,
            len: histNote.length,
            histNote,
          };
        }
      }
    }
    if (bestHistSub) {
      return {
        categoryId: bestHistSub.categoryId,
        source: 'history',
        reason: `شبه «${bestHistSub.histNote}» من سجلّك`,
      };
    }

    const inputTokens = tokenizeArabic(norm);

    // 2. Egyptian Dialect Dictionary (+ custom category names)
    let bestDictMatch: { categoryId: string; score: number; matchedKw: string } | null =
      null;
    for (const rule of normalizedDict) {
      let score = 0;
      let matchedKw = '';
      for (const kw of rule.keywords) {
        if (kw.includes(' ')) {
          if (norm.includes(kw)) {
            score += 3;
            matchedKw = matchedKw || kw;
          }
        } else if (inputTokens.includes(kw)) {
          score += 2;
          matchedKw = matchedKw || kw;
        } else if (kw.length >= 4 && norm.includes(kw)) {
          score += 1;
          matchedKw = matchedKw || kw;
        }
      }
      if (score > 0 && (!bestDictMatch || score > bestDictMatch.score)) {
        bestDictMatch = { categoryId: rule.categoryId, score, matchedKw };
      }
    }
    if (bestDictMatch) {
      return {
        categoryId: bestDictMatch.categoryId,
        source: 'dictionary',
        reason: `كلمة «${bestDictMatch.matchedKw}»`,
      };
    }

    // 2b. Check custom category name/subtitle tokens
    for (const cr of customRules) {
      const hit = cr.terms.find((t) => inputTokens.includes(t));
      if (hit) {
        return {
          categoryId: cr.categoryId,
          source: 'dictionary',
          reason: `تطابق اسم البند «${hit}»`,
        };
      }
    }

    // 3. Lightweight Multinomial Naive Bayes on user's past vocabulary
    if (totalDocs >= 3 && vocab.size > 0 && inputTokens.length > 0) {
      const knownTokens = inputTokens.filter((t) => vocab.has(t));
      if (knownTokens.length === 0) return null;

      const vocabSize = vocab.size;
      const scored: Array<{ catId: string; logProb: number }> = [];

      for (const [catId, docCount] of catDocCounts.entries()) {
        let logProb = Math.log(docCount / totalDocs);
        const tokenMap = catTokenCounts.get(catId);
        const denom = (catTotalTokens.get(catId) ?? 0) + vocabSize;
        for (const tok of knownTokens) {
          const count = tokenMap?.get(tok) ?? 0;
          logProb += Math.log((count + 1) / denom);
        }
        scored.push({ catId, logProb });
      }

      scored.sort((a, b) => b.logProb - a.logProb);
      if (scored.length === 1) {
        return {
          categoryId: scored[0].catId,
          source: 'bayes',
          reason: `تعلّم إحصائي من كلماتك`,
        };
      }
      if (scored.length >= 2 && scored[0].logProb - scored[1].logProb >= 0.35) {
        return {
          categoryId: scored[0].catId,
          source: 'bayes',
          reason: `تعلّم إحصائي من «${knownTokens[0]}»`,
        };
      }
    }

    // 4. Lightweight fuzzy typo match (Levenshtein <= 1 for 4+ char tokens) against dictionary
    for (const tok of inputTokens) {
      if (tok.length < 4) continue;
      for (const rule of normalizedDict) {
        for (const kw of rule.keywords) {
          if (kw.includes(' ') || kw.length < 4) continue;
          if (levenshteinDistance(tok, kw) <= 1) {
            return {
              categoryId: rule.categoryId,
              source: 'dictionary',
              reason: `تطابق قريب مع «${kw}»`,
            };
          }
        }
      }
    }

    return null;
  };

  return { predict };
}
