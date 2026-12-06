import type { ExpenseCategory } from '../constants/categories';

const ARABIC_MONTHS = [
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

const ARABIC_WEEKDAYS = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
] as const;

export function normalizeArabicText(raw: string): string {
  return raw
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim()
    .toLowerCase();
}

function normalizeSingleNumericTerm(term: string, preserveLiveComma = false): string {
  const cleaned = term.replace(/[^0-9.,]/g, '');
  if (!cleaned) return '';

  // Distinguish English thousands separators (e.g. 1,000 or 1,250,000.50) from decimal commas (e.g. 12,5)
  if (/^[1-9]\d{0,2}(,\d{3})+(\.\d*)?$/.test(cleaned)) {
    const noCommas = cleaned.replace(/,/g, '');
    const dotParts = noCommas.split('.');
    return dotParts.length > 2
      ? `${dotParts[0]}.${dotParts.slice(1).join('')}`
      : noCommas;
  }

  // While user is actively typing "1,00" on the way to "1,000" or "12,5", keep trailing comma + up to 2 digits intact
  if (preserveLiveComma && /^[^.]*,\d{0,2}$/.test(cleaned)) {
    const firstComma = cleaned.indexOf(',');
    return (
      cleaned.slice(0, firstComma + 1) +
      cleaned.slice(firstComma + 1).replace(/,/g, '')
    );
  }

  const normalized = cleaned.includes('.')
    ? cleaned.replace(/,/g, '')
    : cleaned.replace(/,/g, '.');

  const dotParts = normalized.split('.');
  return dotParts.length > 2
    ? `${dotParts[0]}.${dotParts.slice(1).join('')}`
    : normalized;
}

function convertDigitsOnly(raw: string): string {
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  let result = '';
  for (const ch of raw) {
    const arIdx = arabicDigits.indexOf(ch);
    if (arIdx !== -1) {
      result += String(arIdx);
      continue;
    }
    const faIdx = persianDigits.indexOf(ch);
    if (faIdx !== -1) {
      result += String(faIdx);
      continue;
    }
    if (ch === '٫') {
      result += '.';
      continue;
    }
    result += ch;
  }
  return result;
}

export function normalizeNumericInput(raw: string, allowPlus = false): string {
  const result = convertDigitsOnly(raw);

  if (!allowPlus) {
    return normalizeSingleNumericTerm(result, false);
  }

  // Collapse consecutive '+' and normalize each '+'-separated term independently
  return result
    .replace(/[^0-9.,+]/g, '')
    .replace(/\++/g, '+')
    .split('+')
    .map((term) => normalizeSingleNumericTerm(term, false))
    .join('+');
}

export function sanitizeLiveNumericInput(raw: string, allowPlus = false): string {
  const result = convertDigitsOnly(raw);

  if (!allowPlus) {
    return normalizeSingleNumericTerm(result, true);
  }

  return result
    .replace(/[^0-9.,+]/g, '')
    .replace(/\++/g, '+')
    .split('+')
    .map((term, idx, arr) =>
      normalizeSingleNumericTerm(term, idx === arr.length - 1),
    )
    .join('+');
}

export function parseNumericInput(raw: string): number {
  const normalized = normalizeNumericInput(raw, false).trim();
  if (!normalized || !/^\d+(\.\d+)?$/.test(normalized)) {
    return Number.NaN;
  }
  return Number.parseFloat(normalized);
}

export function evaluateAmountExpression(raw: string): number {
  const normalized = normalizeNumericInput(raw, true).trim();
  if (!normalized) return Number.NaN;
  const parts = normalized.split('+').map((p) => p.trim());
  if (parts.some((p) => p === '' || !/^\d+(\.\d+)?$/.test(p))) {
    return Number.NaN;
  }
  let sum = 0;
  for (const p of parts) {
    const val = Number.parseFloat(p);
    if (!Number.isFinite(val) || val <= 0) return Number.NaN;
    sum += val;
  }
  const rounded = Math.round(sum * 100) / 100;
  return rounded > 0 ? rounded : Number.NaN;
}

export function formatNumber(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(rounded);
}

export function formatEGP(amount: number, currencySymbol = 'ج.م'): string {
  return `${formatNumber(amount)} ${currencySymbol}`;
}

export function getCurrentMonthKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function formatMonthArabic(monthKey: string): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const monthIdx = Number(monthStr) - 1;
  const monthName = ARABIC_MONTHS[monthIdx] ?? monthStr;
  return `${monthName} ${year}`;
}

export function shiftMonthKey(monthKey: string, delta: number): string {
  const [yearStr, monthStr] = monthKey.split('-');
  const date = new Date(Number(yearStr), Number(monthStr) - 1 + delta, 1);
  return getCurrentMonthKey(date);
}

export function getDaysForAverage(monthKey: string): number {
  const now = new Date();
  const currentKey = getCurrentMonthKey(now);
  if (monthKey === currentKey) {
    return Math.max(1, now.getDate());
  }
  if (monthKey < currentKey) {
    const [yearStr, monthStr] = monthKey.split('-');
    return new Date(Number(yearStr), Number(monthStr), 0).getDate();
  }
  return 1;
}

export function toLocalDateKey(isoTimestamp: string): string {
  const d = new Date(isoTimestamp);
  if (Number.isNaN(d.getTime())) return toLocalDateKey(new Date().toISOString());
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatTimeArabic(isoTimestamp: string): string {
  const d = new Date(isoTimestamp);
  if (Number.isNaN(d.getTime())) return '';
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'م' : 'ص';
  hours = hours % 12;
  if (hours === 0) hours = 12;
  const hoursStr = String(hours).padStart(2, '0');
  return `${hoursStr}:${minutes} ${period}`;
}

export function formatDateHeaderArabic(localDateKey: string): string {
  const todayKey = toLocalDateKey(new Date().toISOString());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = toLocalDateKey(yesterday.toISOString());

  if (localDateKey === todayKey) return 'اليوم';
  if (localDateKey === yesterdayKey) return 'أمس';

  const [y, m, d] = localDateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const weekday = ARABIC_WEEKDAYS[date.getDay()] ?? '';
  const monthName = ARABIC_MONTHS[m - 1] ?? '';
  return `${weekday} ${d} ${monthName}`;
}

export function formatDateTimeFullArabic(isoTimestamp: string): string {
  const dateKey = toLocalDateKey(isoTimestamp);
  const dateLabel = formatDateHeaderArabic(dateKey);
  const timeLabel = formatTimeArabic(isoTimestamp);
  return `${dateLabel} • ${timeLabel}`;
}

export function toLocalDateTimeInputValue(isoTimestamp: string): string {
  const d = new Date(isoTimestamp);
  if (Number.isNaN(d.getTime())) {
    return toLocalDateTimeInputValue(new Date().toISOString());
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${day}T${hh}:${mm}`;
}

export function fromLocalDateTimeInputValue(localVal: string): string {
  if (!localVal) return new Date().toISOString();
  const parsed = new Date(localVal);
  if (Number.isNaN(parsed.getTime())) return new Date().toISOString();
  return parsed.toISOString();
}

export interface CategorySummaryRow {
  category: ExpenseCategory;
  total: number;
  percentage: number;
  count: number;
}

export function generateWhatsAppSummary(params: {
  monthKey: string;
  monthIncome: number;
  carriedOver: number;
  carryOverEnabled: boolean;
  totalSpent: number;
  remaining: number;
  monthSavingsAdded?: number;
  monthSavingsWithdrawn?: number;
  savingsBalance?: number;
  currencySymbol?: string;
  categoriesBreakdown: CategorySummaryRow[];
}): string {
  const {
    monthKey,
    monthIncome,
    carriedOver,
    carryOverEnabled,
    totalSpent,
    remaining,
    monthSavingsAdded = 0,
    monthSavingsWithdrawn = 0,
    savingsBalance,
    currencySymbol = 'ج.م',
    categoriesBreakdown,
  } = params;

  const fmt = (val: number) => formatEGP(val, currencySymbol);
  const monthTitle = formatMonthArabic(monthKey);
  const lines: string[] = [
    `📊 *ملخص مصروف البيت — ${monthTitle}*`,
    `━━━━━━━━━━━━━━━━━━`,
    `💵 *إجمالي المستلم:* ${fmt(monthIncome)}`,
  ];

  if (carryOverEnabled && carriedOver !== 0) {
    lines.push(`🔄 *مرحل من الشهر السابق:* ${fmt(carriedOver)}`);
  }

  if (monthSavingsWithdrawn > 0) {
    lines.push(`📤 *مسحوب من التحويش:* +${fmt(monthSavingsWithdrawn)}`);
  }

  lines.push(`🛒 *إجمالي المصروفات الفعلية:* ${fmt(totalSpent)}`);

  if (monthSavingsAdded > 0) {
    lines.push(`🐷 *محجوز للتحويش هذا الشهر:* ${fmt(monthSavingsAdded)}`);
  }

  lines.push(
    `${remaining >= 0 ? '✅' : '⚠️'} *المتبقي حالياً:* ${fmt(remaining)}`,
  );

  if (savingsBalance !== undefined && savingsBalance > 0) {
    lines.push(`🏦 *رصيد التحويش المتراكم:* ${fmt(savingsBalance)}`);
  }

  if (categoriesBreakdown.length > 0) {
    lines.push('');
    lines.push(`📂 *تفاصيل المصاريف حسب البند:*`);
    for (const row of categoriesBreakdown) {
      const pct = row.percentage.toFixed(1);
      lines.push(`• ${row.category.name}: ${fmt(row.total)} (${pct}%)`);
    }
  } else {
    lines.push('');
    lines.push(`لا توجد مصروفات مسجلة في هذا الشهر حتى الآن.`);
  }

  lines.push('');
  lines.push(`_تم التحديث من تطبيق مصروف البيت_`);
  return lines.join('\n');
}

export function generateWeeklyWhatsAppSummary(params: {
  transactions: Array<{
    type: 'income' | 'expense';
    amount: number;
    categoryId?: string;
    paymentMethod?: string;
    timestamp: string;
  }>;
  categoriesMap: Map<string, ExpenseCategory>;
  savingsCategoryId: string;
  savingsWithdrawMethod: string;
  miscCategory: ExpenseCategory;
  currencySymbol?: string;
  now?: Date;
}): string {
  const {
    transactions,
    categoriesMap,
    savingsCategoryId,
    savingsWithdrawMethod,
    miscCategory,
    currencySymbol = 'ج.م',
    now = new Date(),
  } = params;

  const endMs = now.getTime();
  const startMs = endMs - 7 * 24 * 60 * 60 * 1000;
  let weeklyIncome = 0;
  let weeklySpent = 0;
  let weeklySaved = 0;
  const catTotals = new Map<string, number>();

  for (const tx of transactions) {
    const ms = new Date(tx.timestamp).getTime();
    if (Number.isNaN(ms) || ms < startMs || ms > endMs) continue;
    if (tx.type === 'income') {
      if (tx.paymentMethod !== savingsWithdrawMethod) weeklyIncome += tx.amount;
    } else if (tx.categoryId === savingsCategoryId) {
      weeklySaved += tx.amount;
    } else {
      weeklySpent += tx.amount;
      const catId =
        tx.categoryId && categoriesMap.has(tx.categoryId)
          ? tx.categoryId
          : miscCategory.id;
      catTotals.set(catId, (catTotals.get(catId) ?? 0) + tx.amount);
    }
  }

  const fmt = (val: number) => formatEGP(val, currencySymbol);
  const lines: string[] = [
    `📅 *ملخص الأسبوع (آخر 7 أيام) — مصروف البيت*`,
    `━━━━━━━━━━━━━━━━━━`,
    `🛒 *إجمالي مصروفات الأسبوع:* ${fmt(weeklySpent)}`,
  ];
  if (weeklyIncome > 0) lines.push(`💵 *المستلم خلال الأسبوع:* ${fmt(weeklyIncome)}`);
  if (weeklySaved > 0) lines.push(`🐷 *محجوز للتحويش:* ${fmt(weeklySaved)}`);

  const sortedCats = Array.from(catTotals.entries()).sort((a, b) => b[1] - a[1]);
  if (sortedCats.length > 0) {
    lines.push('');
    lines.push(`📂 *أبرز بنود الصرف:*`);
    for (const [catId, amt] of sortedCats.slice(0, 6)) {
      const name = categoriesMap.get(catId)?.name ?? miscCategory.name;
      const pct = weeklySpent > 0 ? ((amt / weeklySpent) * 100).toFixed(0) : '0';
      lines.push(`• ${name}: ${fmt(amt)} (${pct}%)`);
    }
  } else {
    lines.push('');
    lines.push('لا توجد مصروفات مسجلة خلال آخر 7 أيام.');
  }

  lines.push('');
  lines.push(`_تم التحديث من تطبيق مصروف البيت_`);
  return lines.join('\n');
}
