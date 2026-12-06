import {
  MISC_CATEGORY,
  PAYMENT_METHODS,
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';
import type { RecurringBill, TransactionType } from '../db/database';
import type { ExpenseClassifier } from './classifier';
import { normalizeArabicText, normalizeNumericInput } from './format';

export interface ParsedExpenseItem {
  id: string;
  type: TransactionType;
  note: string;
  amount: number;
  categoryId: string;
  paymentMethod?: string;
  predictionSource: 'rule' | 'history' | 'dictionary' | 'bayes' | 'fallback';
  predictionReason?: string;
  timestampIso?: string;
  dateLabel?: string;
  recurringBillId?: string;
  matchedBillName?: string;
  foreignAmount?: number;
  foreignCurrency?: string;
  exchangeRate?: number;
}

const FX_CURRENCY_ALIASES: Array<{ regex: RegExp; code: string }> = [
  { regex: /(?:ريال\s*سعودي|ريال|ر\.س)/, code: 'SAR' },
  { regex: /(?:دولار|USD|\$)/i, code: 'USD' },
  { regex: /(?:درهم\s*اماراتي|درهم|د\.إ)/, code: 'AED' },
  { regex: /(?:دينار\s*كويتي|دينار|د\.ك)/, code: 'KWD' },
  { regex: /(?:يورو|EUR|€)/i, code: 'EUR' },
];

const SINGLE_NUM_WORDS: Record<string, number> = {
  واحد: 1,
  واحده: 1,
  اتنين: 2,
  اثنين: 2,
  تلاته: 3,
  ثلاثه: 3,
  تلات: 3,
  ثلاث: 3,
  اربعه: 4,
  اربع: 4,
  خمسه: 5,
  خمس: 5,
  سته: 6,
  ست: 6,
  سبعه: 7,
  سبع: 7,
  تمانيه: 8,
  ثمانيه: 8,
  تمن: 8,
  ثمان: 8,
  تسعه: 9,
  تسع: 9,
  عشره: 10,
  عشر: 10,
  حداشر: 11,
  احدعشر: 11,
  اتناشر: 12,
  اثناشر: 12,
  تلتاشر: 13,
  ثلاثهعشر: 13,
  اربعتاشر: 14,
  خمستاشر: 15,
  ستاشر: 16,
  سبعتاشر: 17,
  تمنتاشر: 18,
  تسعتاشر: 19,
};

const TENS_WORDS: Record<string, number> = {
  عشرين: 20,
  تلاتين: 30,
  ثلاثين: 30,
  اربعين: 40,
  خمسين: 50,
  ستين: 60,
  سبعين: 70,
  تمانين: 80,
  ثمانين: 80,
  تسعين: 90,
};

const HUNDREDS_WORDS: Record<string, number> = {
  ميه: 100,
  مائه: 100,
  ميتين: 200,
  مائتين: 200,
  تلتميه: 300,
  تلاتميه: 300,
  ثلاثمائه: 300,
  ربعميه: 400,
  اربعميه: 400,
  اربعمائه: 400,
  خمسميه: 500,
  خمسمائه: 500,
  ستميه: 600,
  ستمائه: 600,
  سبعميه: 700,
  سبعمائه: 700,
  تمنميه: 800,
  تمانميه: 800,
  ثمانمائه: 800,
  تسعميه: 900,
  تسعمائه: 900,
};

const THOUSANDS_WORDS: Record<string, number> = {
  الف: 1000,
  الفين: 2000,
  الاف: 1000,
  تلاف: 1000,
};

const FRACTION_WORDS: Record<string, number> = {
  ونص: 0.5,
  ونصف: 0.5,
  نص: 0.5,
  وربع: 0.25,
  ربع: 0.25,
};

const CURRENCY_STOPWORDS = new Set(['جنيه', 'جنيهات', 'ج', 'جم', 'ج.م', 'قرش']);
const PRICE_MARKERS = new Set(['ب', 'بـ', 'بمبلغ', 'سعر', 'تمن', 'تمنه', 'تمنها', 'على', 'علي', 'حوالي']);

const FILLER_PREFIX_REGEX =
  /^(?:و\s*|(?:ثم|كمان|برضو|جبت|اشتريت|دفعت|صرفنا|صرفت|عملت|خدت|طلعت|حاسبت(?:\s+على)?)(?:\s+|$))+/g;

function normalizeTokenForNumber(token: string): string {
  return normalizeArabicText(token).replace(/[^\u0600-\u06FF0-9.]/g, '');
}

function parseArabicNumberSequence(
  rawTokens: string[],
  startIdx: number,
  prevNormToken: string,
): { value: number; consumed: number } | null {
  let idx = startIdx;
  let total = 0;
  let hasBigNumber = false;
  let hasDigit = false;
  let consumed = 0;

  while (idx < rawTokens.length) {
    const raw = rawTokens[idx];
    const strippedLeadingWaw =
      idx > startIdx && raw.startsWith('و') && raw.length > 1
        ? raw.slice(1)
        : raw;

    const normWithWaw = normalizeTokenForNumber(raw);
    const norm = normalizeTokenForNumber(strippedLeadingWaw);

    // Handle "ونص" / "وربع" after a number
    if (idx > startIdx && (normWithWaw === 'ونص' || normWithWaw === 'ونصف' || normWithWaw === 'وربع' || norm === 'نص' || norm === 'نصف' || norm === 'ربع')) {
      const frac = normWithWaw.includes('ربع') || norm === 'ربع' ? 0.25 : 0.5;
      if (total >= 1000 && total % 1000 === 0) {
        total += frac * 1000;
      } else {
        total += frac;
      }
      consumed += 1;
      idx += 1;
      continue;
    }

    // Plain numeric token inside a phrase (e.g. "200 ونص")
    const numericCandidate = normalizeNumericInput(strippedLeadingWaw);
    if (/^\d+(\.\d+)?$/.test(numericCandidate) && idx === startIdx) {
      total += Number.parseFloat(numericCandidate);
      hasDigit = true;
      consumed += 1;
      idx += 1;
      continue;
    }

    // Check thousands like "تلات تلاف" or "خمس الاف"
    if (
      idx + 1 < rawTokens.length &&
      SINGLE_NUM_WORDS[norm] !== undefined &&
      THOUSANDS_WORDS[normalizeTokenForNumber(rawTokens[idx + 1])] === 1000
    ) {
      total += SINGLE_NUM_WORDS[norm] * 1000;
      hasBigNumber = true;
      consumed += 2;
      idx += 2;
      continue;
    }

    if (norm === 'الف' || norm === 'الفين') {
      total += THOUSANDS_WORDS[norm];
      hasBigNumber = true;
      consumed += 1;
      idx += 1;
      continue;
    }

    if (HUNDREDS_WORDS[norm] !== undefined) {
      total += HUNDREDS_WORDS[norm];
      hasBigNumber = true;
      consumed += 1;
      idx += 1;
      continue;
    }

    if (TENS_WORDS[norm] !== undefined) {
      total += TENS_WORDS[norm];
      hasBigNumber = true;
      consumed += 1;
      idx += 1;
      continue;
    }

    if (SINGLE_NUM_WORDS[norm] !== undefined) {
      // Only treat single-digit words as price numbers if preceded by price marker,
      // part of a larger number, or followed by currency/fraction word
      const nextNorm =
        idx + 1 < rawTokens.length
          ? normalizeTokenForNumber(rawTokens[idx + 1])
          : '';
      const isMarked =
        PRICE_MARKERS.has(prevNormToken) ||
        CURRENCY_STOPWORDS.has(nextNorm) ||
        FRACTION_WORDS[nextNorm] !== undefined ||
        hasBigNumber ||
        (idx + 1 < rawTokens.length &&
          TENS_WORDS[normalizeTokenForNumber(rawTokens[idx + 1].replace(/^و/, ''))] !== undefined);
      if (!isMarked) break;

      total += SINGLE_NUM_WORDS[norm];
      consumed += 1;
      idx += 1;
      continue;
    }

    break;
  }

  if (consumed === 0 || total <= 0) return null;
  if (!hasBigNumber && !hasDigit && consumed === 1) {
    const nextNorm =
      idx < rawTokens.length ? normalizeTokenForNumber(rawTokens[idx]) : '';
    if (!PRICE_MARKERS.has(prevNormToken) && !CURRENCY_STOPWORDS.has(nextNorm)) {
      return null;
    }
  }

  return { value: Math.round(total * 100) / 100, consumed };
}

export function normalizeEgyptianSpokenText(rawText: string): string {
  // Normalize Arabic/Persian digits first (keeping spaces and words intact)
  let text = rawText.replace(/[٠-٩]/g, (d) =>
    String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)),
  );
  text = text.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
  text = text.replace(/٫/g, '.');
  // Detach "بـ" or "ب" prefix stuck to a digit (e.g. "ب220" or "بـ220" -> "بـ 220")
  text = text.replace(/(^|\s)بـ?(\d+(?:\.\d+)?)/g, '$1بـ $2');
  // Detach leading "و" stuck to a digit? Usually not needed, e.g. "و20" -> "و 20"
  text = text.replace(/(^|\s)و(\d+(?:\.\d+)?)/g, '$1و $2');

  const lines = text.split(/\n+/);
  const convertedLines = lines.map((line) => {
    const tokens = line.trim().split(/\s+/).filter(Boolean);
    const out: string[] = [];
    let i = 0;
    while (i < tokens.length) {
      const prevNorm = i > 0 ? normalizeTokenForNumber(tokens[i - 1]) : '';
      const parsed = parseArabicNumberSequence(tokens, i, prevNorm);
      if (parsed && parsed.consumed > 0) {
        out.push(String(parsed.value));
        i += parsed.consumed;
      } else {
        out.push(tokens[i]);
        i += 1;
      }
    }
    return out.join(' ');
  });

  return convertedLines.join('\n');
}

function cleanParsedNote(rawNote: string): string {
  let s = rawNote.trim();
  // Strip currency words at start/end
  s = s.replace(/(?:^|\s)(?:جنيهات|جنيه|ج\.م|جم|قرش)(?=\s|$)/g, ' ');
  // Strip trailing/leading price markers
  s = s.replace(/(?:\s|^)(?:بـ|ب|بمبلغ|سعر|تمنه|تمنها|تمن|حوالي|بس|فقط)\s*$/g, '');
  s = s.replace(/^\s*(?:بـ|ب|على|في)\s+/g, '');
  // Strip leading Egyptian action verbs and conjunctions
  let prev = '';
  while (prev !== s) {
    prev = s;
    s = s.replace(FILLER_PREFIX_REGEX, '').trim();
  }
  s = s.replace(/[،,.;:]+$/g, '').replace(/^[،,.;:]+/g, '').trim();
  return s;
}

interface PriceSpan {
  start: number;
  end: number;
  amount: number;
  hasExplicitMarker: boolean;
}

function findPriceSpansInClause(clause: string): PriceSpan[] {
  const spans: PriceSpan[] = [];
  // Matches optional marker + number + optional currency
  const regex =
    /(?:^|(?<=\s))(?:(بـ|ب|بمبلغ|سعر|تمنه|تمنها|على|حوالي)\s+)?(\d+(?:,\d{3})*(?:\.\d+)?)\s*(جنيهات|جنيه|ج\.م|جم|ج)?(?=\s|$|[،,])/g;

  let m: RegExpExecArray | null;
  while ((m = regex.exec(clause)) !== null) {
    const numStr = m[2].replace(/,/g, '');
    const amount = Math.round(Number.parseFloat(numStr) * 100) / 100;
    if (!Number.isFinite(amount) || amount <= 0) continue;

    spans.push({
      start: m.index,
      end: m.index + m[0].length,
      amount,
      hasExplicitMarker: Boolean(m[1] || m[3]),
    });
  }

  return spans;
}

function parseSingleClause(clause: string): Array<{ note: string; amount: number }> {
  const trimmed = clause.trim();
  if (!trimmed) return [];

  const spans = findPriceSpansInClause(trimmed);
  if (spans.length === 0) return [];

  // Filter out likely quantity numbers when an explicit price span exists right after
  // e.g. "2 كيلو طماطم بـ 50" -> keep "بـ 50", ignore "2"
  const filteredSpans: PriceSpan[] = [];
  for (let i = 0; i < spans.length; i++) {
    const cur = spans[i];
    const next = spans[i + 1];
    if (
      !cur.hasExplicitMarker &&
      next &&
      next.hasExplicitMarker &&
      cur.amount <= 20
    ) {
      const between = trimmed.slice(cur.end, next.start).trim();
      const betweenWords = between.split(/\s+/).filter(Boolean);
      // If no conjunction "و" separating another item between cur and next, cur is a quantity
      if (
        betweenWords.length > 0 &&
        betweenWords.length <= 4 &&
        !betweenWords.some((w) => w === 'و' || w.startsWith('و'))
      ) {
        continue;
      }
    }
    filteredSpans.push(cur);
  }

  if (filteredSpans.length === 0) return [];

  // Detect "amount before item" order when the first span has no item text before it
  const beforeFirstClean = cleanParsedNote(trimmed.slice(0, filteredSpans[0].start));
  const amountFirstOrder = beforeFirstClean.length === 0;

  const items: Array<{ note: string; amount: number }> = [];

  if (amountFirstOrder) {
    for (let i = 0; i < filteredSpans.length; i++) {
      const cur = filteredSpans[i];
      const nextStart =
        i + 1 < filteredSpans.length ? filteredSpans[i + 1].start : trimmed.length;
      const rawNote = trimmed.slice(cur.end, nextStart);
      const note = cleanParsedNote(rawNote) || 'مصروف';
      items.push({ note, amount: cur.amount });
    }
  } else {
    let cursor = 0;
    for (let i = 0; i < filteredSpans.length; i++) {
      const cur = filteredSpans[i];
      const rawNote = trimmed.slice(cursor, cur.start);
      const note = cleanParsedNote(rawNote) || 'مصروف';
      items.push({ note, amount: cur.amount });
      cursor = cur.end;
    }
  }

  return items;
}

function extractRelativeDate(
  clause: string,
  now: Date,
): { cleaned: string; timestampIso?: string; dateLabel?: string } {
  const twoDaysRegex = /(?:^|\s)(?:اول\s+امبارح|أول\s+امبارح|أول\s+أمس)(?=\s|$|[،,])/g;
  if (twoDaysRegex.test(clause)) {
    const d = new Date(now);
    d.setDate(d.getDate() - 2);
    return {
      cleaned: clause.replace(twoDaysRegex, ' ').trim(),
      timestampIso: d.toISOString(),
      dateLabel: 'أول أمس',
    };
  }

  const yesterdayRegex = /(?:^|\s)(?:امبارح|أمس|البارحه)(?=\s|$|[،,])/g;
  if (yesterdayRegex.test(clause)) {
    const d = new Date(now);
    d.setDate(d.getDate() - 1);
    return {
      cleaned: clause.replace(yesterdayRegex, ' ').trim(),
      timestampIso: d.toISOString(),
      dateLabel: 'أمس',
    };
  }

  const todayRegex = /(?:^|\s)(?:النهارده|النهاردة|اليوم)(?=\s|$|[،,])/g;
  if (todayRegex.test(clause)) {
    return {
      cleaned: clause.replace(todayRegex, ' ').trim(),
    };
  }

  return { cleaned: clause };
}

function extractInlineFxClause(clause: string): {
  note: string;
  amount: number;
  foreignAmount: number;
  foreignCurrency: string;
  exchangeRate: number;
} | null {
  const fxPattern =
    /(\d+(?:\.\d+)?)\s*(ريال\s*سعودي|ريال|ر\.س|دولار|USD|\$|درهم\s*اماراتي|درهم|د\.إ|دينار\s*كويتي|دينار|د\.ك|يورو|EUR|€)\s*(?:بسعر|سعر|على|علي|بـ|ب|×|x)\s*(\d+(?:\.\d+)?)/i;
  const match = fxPattern.exec(clause);
  if (!match) return null;

  const foreignAmount = Math.round(Number.parseFloat(match[1]) * 100) / 100;
  const exchangeRate = Math.round(Number.parseFloat(match[3]) * 10000) / 10000;
  if (
    !Number.isFinite(foreignAmount) ||
    foreignAmount <= 0 ||
    !Number.isFinite(exchangeRate) ||
    exchangeRate <= 0
  ) {
    return null;
  }

  const currencyToken = match[2];
  const matchedCur = FX_CURRENCY_ALIASES.find((c) => c.regex.test(currencyToken));
  if (!matchedCur) return null;

  const primaryAmount = Math.round(foreignAmount * exchangeRate * 100) / 100;
  const leftoverText = `${clause.slice(0, match.index)} ${clause.slice(match.index + match[0].length)}`;
  const cleanedNote =
    cleanParsedNote(leftoverText) ||
    `تحويل ${foreignAmount} ${currencyToken.trim()}`;

  return {
    note: cleanedNote,
    amount: primaryAmount,
    foreignAmount,
    foreignCurrency: matchedCur.code,
    exchangeRate,
  };
}

function matchRecurringBillByNote(
  note: string,
  recurringBills: RecurringBill[],
): RecurringBill | undefined {
  const normNote = normalizeArabicText(note);
  if (!normNote) return undefined;
  for (const bill of recurringBills) {
    const normBill = normalizeArabicText(bill.name);
    if (!normBill) continue;
    if (normNote.includes(normBill)) return bill;
    // Match main significant tokens (e.g. "نت" -> "نت ارضي", "كهرباء" -> "فاتوره كهرباء")
    const billTokens = normBill
      .split(/\s+/)
      .filter((t) => t.length >= 2 && t !== 'فاتوره' && t !== 'ارضي' && t !== 'الاولاد');
    if (
      billTokens.length > 0 &&
      billTokens.some((tok) => normNote.split(/\s+/).includes(tok))
    ) {
      return bill;
    }
  }
  return undefined;
}

function detectIncomeClause(clause: string): {
  isIncome: boolean;
  paymentMethod: string;
  cleaned: string;
} {
  const norm = normalizeArabicText(clause);
  const incomeTriggers = [
    'استلمت',
    'وصلني',
    'قبضت',
    'جالي',
    'تحويل داخل',
    'اتحولي',
    'اضافه رصيد',
    'مصروف الشهر وصل',
    'مصروف الاسبوع وصل',
  ];
  const isIncome = incomeTriggers.some((t) => norm.includes(t));
  if (!isIncome) {
    return { isIncome: false, paymentMethod: PAYMENT_METHODS[0], cleaned: clause };
  }

  let paymentMethod: string = PAYMENT_METHODS[0];
  if (norm.includes('انستاباي') || norm.includes('instapay')) {
    paymentMethod = PAYMENT_METHODS[1];
  } else if (norm.includes('فودافون كاش') || norm.includes('محفظه')) {
    paymentMethod = PAYMENT_METHODS[2];
  } else if (norm.includes('تحويل بنكي') || norm.includes('بنك')) {
    paymentMethod = PAYMENT_METHODS[3];
  }

  const cleaned = clause
    .replace(
      /(?:^|\s)(?:استلمت|وصلني|قبضت|جالي|اتحولي|تحويل\s+داخل)(?=\s|$)/g,
      ' ',
    )
    .trim();

  return { isIncome: true, paymentMethod, cleaned: cleaned || clause };
}

export function parseEgyptianExpenseText(params: {
  rawText: string;
  categories: ExpenseCategory[];
  classifier?: ExpenseClassifier;
  recurringBills?: RecurringBill[];
  now?: Date;
}): ParsedExpenseItem[] {
  const {
    rawText,
    categories,
    classifier,
    recurringBills = [],
    now = new Date(),
  } = params;
  if (!rawText.trim()) return [];

  const normalized = normalizeEgyptianSpokenText(rawText);
  // Split by newlines, commas (non-numeric), or explicit mixed action-verb boundaries ("وصرفت", "واستلمت", ...)
  const clauses = normalized
    .split(
      /\n+|،|(?<!\d),(?!\d)|\s+(?=و(?:صرفت|صرفنا|دفعت|جبت|اشتريت|استلمت|وصلني|قبضت|جالي|اتحولي)(?:\s|$))/,
    )
    .map((c) => c.trim())
    .filter(Boolean);

  const fallbackCategoryId =
    categories.find((c) => c.id !== SAVINGS_CATEGORY_ID)?.id ?? MISC_CATEGORY.id;

  const results: ParsedExpenseItem[] = [];
  let idx = 0;

  for (const rawClause of clauses) {
    const { cleaned: dateStripped, timestampIso, dateLabel } = extractRelativeDate(
      rawClause,
      now,
    );
    const { isIncome, paymentMethod, cleaned: clause } =
      detectIncomeClause(dateStripped);

    const fxParsed = extractInlineFxClause(clause);
    if (fxParsed) {
      if (isIncome) {
        results.push({
          id: `parsed_${idx++}_${Date.now()}`,
          type: 'income',
          note: fxParsed.note || 'استلام مصروف',
          amount: fxParsed.amount,
          categoryId: fallbackCategoryId,
          paymentMethod,
          predictionSource: 'fallback',
          timestampIso,
          dateLabel,
          foreignAmount: fxParsed.foreignAmount,
          foreignCurrency: fxParsed.foreignCurrency,
          exchangeRate: fxParsed.exchangeRate,
        });
        continue;
      }

      const matchedBill = matchRecurringBillByNote(fxParsed.note, recurringBills);
      const prediction = classifier?.predict(fxParsed.note);
      const targetCatId =
        matchedBill && categories.some((c) => c.id === matchedBill.categoryId)
          ? matchedBill.categoryId
          : prediction && categories.some((c) => c.id === prediction.categoryId)
            ? prediction.categoryId
            : fallbackCategoryId;

      results.push({
        id: `parsed_${idx++}_${Date.now()}`,
        type: 'expense',
        note: fxParsed.note,
        amount: fxParsed.amount,
        categoryId: targetCatId,
        predictionSource: prediction ? prediction.source : 'fallback',
        predictionReason: prediction?.reason,
        timestampIso,
        dateLabel,
        recurringBillId: matchedBill?.id,
        matchedBillName: matchedBill?.name,
        foreignAmount: fxParsed.foreignAmount,
        foreignCurrency: fxParsed.foreignCurrency,
        exchangeRate: fxParsed.exchangeRate,
      });
      continue;
    }

    const parsedPairs = parseSingleClause(clause);
    for (const pair of parsedPairs) {
      if (isIncome) {
        results.push({
          id: `parsed_${idx++}_${Date.now()}`,
          type: 'income',
          note: pair.note === 'مصروف' ? 'استلام رصيد' : pair.note,
          amount: pair.amount,
          categoryId: fallbackCategoryId,
          paymentMethod,
          predictionSource: 'fallback',
          timestampIso,
          dateLabel,
        });
        continue;
      }

      const matchedBill = matchRecurringBillByNote(pair.note, recurringBills);
      const prediction = classifier?.predict(pair.note);
      const validCategoryId =
        matchedBill && categories.some((c) => c.id === matchedBill.categoryId)
          ? matchedBill.categoryId
          : prediction && categories.some((c) => c.id === prediction.categoryId)
            ? prediction.categoryId
            : fallbackCategoryId;

      results.push({
        id: `parsed_${idx++}_${Date.now()}`,
        type: 'expense',
        note: pair.note,
        amount: pair.amount,
        categoryId: validCategoryId,
        predictionSource: prediction ? prediction.source : 'fallback',
        predictionReason: matchedBill
          ? `مطابقة التزام: ${matchedBill.name}`
          : prediction?.reason,
        timestampIso,
        dateLabel,
        recurringBillId: matchedBill?.id,
        matchedBillName: matchedBill?.name,
      });
    }
  }

  return results;
}
