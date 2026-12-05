import * as XLSX from 'xlsx';
import {
  MISC_CATEGORY,
  SAVINGS_WITHDRAW_METHOD,
} from '../constants/categories';
import { getCurrencyByCode } from '../constants/currencies';
import type { MonthlyExportData } from './exportTypes';
import {
  formatMonthArabic,
  formatNumber,
  formatTimeArabic,
  toLocalDateKey,
} from './format';
import { shareOrDownloadFile } from './shareFile';

export async function exportMonthToXlsx(
  data: MonthlyExportData,
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const monthTitle = formatMonthArabic(data.monthKey);
  const wb = XLSX.utils.book_new();
  wb.Workbook = { Views: [{ RTL: true }] };

  const sym = data.currencySymbol || 'ج.م';
  const summaryRows: (string | number)[][] = [
    ['تقرير مصروف البيت', monthTitle],
    [],
    ['البند', `القيمة (${sym})`],
    ['إجمالي المصروف المستلم', Math.round(data.monthIncome * 100) / 100],
  ];

  if (data.carryOverEnabled && data.carriedOver !== 0) {
    summaryRows.push([
      'مرحل من الشهر السابق',
      Math.round(data.carriedOver * 100) / 100,
    ]);
  }

  if (data.monthSavingsWithdrawn && data.monthSavingsWithdrawn > 0) {
    summaryRows.push([
      'مسحوب من التحويش',
      Math.round(data.monthSavingsWithdrawn * 100) / 100,
    ]);
  }

  summaryRows.push([
    'إجمالي اللي اتصرف فعلياً',
    Math.round(data.totalSpent * 100) / 100,
  ]);

  if (data.monthSavingsAdded && data.monthSavingsAdded > 0) {
    summaryRows.push([
      'محجوز للتحويش هذا الشهر',
      Math.round(data.monthSavingsAdded * 100) / 100,
    ]);
  }

  summaryRows.push(
    ['المتبقي حالياً', Math.round(data.remaining * 100) / 100],
    ['رصيد التحويش المتراكم', Math.round(data.savingsBalance * 100) / 100],
    [],
    ['تفاصيل المصاريف حسب البند', `المبلغ (${sym})`, 'النسبة (%)', 'عدد العمليات'],
  );

  for (const row of data.breakdown) {
    summaryRows.push([
      row.category.name,
      Math.round(row.total * 100) / 100,
      `${row.percentage.toFixed(1)}%`,
      row.count,
    ]);
  }

  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  wsSummary['!views'] = [{ RTL: true }];
  wsSummary['!cols'] = [{ wch: 28 }, { wch: 18 }, { wch: 14 }, { wch: 14 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'ملخص الشهر');

  const sortedTxs = [...data.transactions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  const ledgerRows: (string | number)[][] = [
    ['التاريخ', 'الوقت', 'النوع', 'البند / طريقة الاستلام', `المبلغ (${sym})`, 'ملاحظة'],
  ];

  for (const tx of sortedTxs) {
    const dateStr = toLocalDateKey(tx.timestamp);
    const timeStr = formatTimeArabic(tx.timestamp);
    const typeLabel =
      tx.type === 'income'
        ? tx.paymentMethod === SAVINGS_WITHDRAW_METHOD
          ? 'سحب تحويش'
          : 'مستلم'
        : 'مصروف';
    const catOrMethod =
      tx.type === 'income'
        ? tx.paymentMethod || 'كاش'
        : (data.categoriesMap.get(tx.categoryId || MISC_CATEGORY.id)?.name ??
          MISC_CATEGORY.name);

    const fxTag =
      tx.foreignAmount && tx.foreignCurrency
        ? `[${formatNumber(tx.foreignAmount)} ${getCurrencyByCode(tx.foreignCurrency).symbol} × ${tx.exchangeRate}]`
        : '';
    const fullNote = [tx.note || '', fxTag].filter(Boolean).join(' ');

    ledgerRows.push([
      dateStr,
      timeStr,
      typeLabel,
      catOrMethod,
      Math.round(tx.amount * 100) / 100,
      fullNote,
    ]);
  }

  const wsLedger = XLSX.utils.aoa_to_sheet(ledgerRows);
  wsLedger['!views'] = [{ RTL: true }];
  wsLedger['!cols'] = [
    { wch: 14 },
    { wch: 12 },
    { wch: 10 },
    { wch: 26 },
    { wch: 15 },
    { wch: 32 },
  ];
  XLSX.utils.book_append_sheet(wb, wsLedger, 'سجل العمليات');

  const arrayBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  return shareOrDownloadFile(
    blob,
    `masrouf-el-beit-${data.monthKey}.xlsx`,
    `تقرير مصروف البيت - ${monthTitle}`,
  );
}
