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

  lines.push(`🛒 *إجمالي المصروفات:* ${fmt(totalSpent)}`);
  lines.push(
    `${remaining >= 0 ? '✅' : '⚠️'} *المتبقي حالياً:* ${fmt(remaining)}`,
  );

  if (savingsBalance !== undefined && savingsBalance > 0) {
    lines.push(`🐷 *رصيد التحويش المتراكم:* ${fmt(savingsBalance)}`);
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
