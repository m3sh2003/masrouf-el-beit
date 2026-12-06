import { useState } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  Copy,
  FileSpreadsheet,
  FileText,
  Loader2,
  MessageCircle,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import {
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
} from '../constants/categories';
import type { Transaction } from '../db/database';
import { useModalBehavior } from '../hooks/useModalBehavior';
import type { MonthlyExportData } from '../utils/exportTypes';
import {
  formatMonthArabic,
  generateWeeklyWhatsAppSummary,
  generateWhatsAppSummary,
} from '../utils/format';
import { copyTextToClipboard, shareTextContent } from '../utils/shareFile';

interface ExportShareModalProps {
  isOpen: boolean;
  data: MonthlyExportData;
  allTransactions?: Transaction[];
  onClose: () => void;
  onToast: (message: string) => void;
}

async function importWithChunkRecovery<T>(loader: () => Promise<T>): Promise<T> {
  try {
    return await loader();
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : '';
    if (
      msg.includes('dynamically imported module') ||
      msg.includes('chunk') ||
      msg.includes('loading css')
    ) {
      window.location.reload();
    }
    throw err;
  }
}

export function ExportShareModal({
  isOpen,
  data,
  allTransactions = data.transactions,
  onClose,
  onToast,
}: ExportShareModalProps) {
  const [busyAction, setBusyAction] = useState<'pdf' | 'xlsx' | null>(null);
  const [whatsAppPeriod, setWhatsAppPeriod] = useState<'monthly' | 'weekly'>('monthly');

  useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  const monthTitle = formatMonthArabic(data.monthKey);
  const isNative = Capacitor.isNativePlatform();

  const buildSummaryText = () =>
    whatsAppPeriod === 'weekly'
      ? generateWeeklyWhatsAppSummary({
          transactions: allTransactions,
          categoriesMap: data.categoriesMap,
          savingsCategoryId: SAVINGS_CATEGORY_ID,
          savingsWithdrawMethod: SAVINGS_WITHDRAW_METHOD,
          miscCategory: MISC_CATEGORY,
          currencySymbol: data.currencySymbol,
        })
      : generateWhatsAppSummary({
          monthKey: data.monthKey,
          monthIncome: data.monthIncome,
          carriedOver: data.carriedOver,
          carryOverEnabled: data.carryOverEnabled,
          totalSpent: data.totalSpent,
          remaining: data.remaining,
          monthSavingsAdded: data.monthSavingsAdded,
          monthSavingsWithdrawn: data.monthSavingsWithdrawn,
          savingsBalance: data.savingsBalance,
          currencySymbol: data.currencySymbol,
          categoriesBreakdown: data.breakdown,
        });

  const handleCopyOnly = async () => {
    try {
      await copyTextToClipboard(buildSummaryText());
      onToast(
        whatsAppPeriod === 'weekly'
          ? 'تم نسخ ملخص الأسبوع للواتساب ✓'
          : 'تم نسخ ملخص الشهر للواتساب ✓',
      );
      onClose();
    } catch {
      onToast('تعذر نسخ الملخص');
    }
  };

  const handleWhatsAppShare = async () => {
    try {
      const result = await shareTextContent(
        whatsAppPeriod === 'weekly'
          ? 'ملخص الأسبوع - مصروف البيت'
          : `ملخص مصروف البيت - ${monthTitle}`,
        buildSummaryText(),
      );
      if (result === 'shared') {
        onClose();
      } else if (result === 'copied') {
        onToast(
          whatsAppPeriod === 'weekly'
            ? 'تم نسخ ملخص الأسبوع للواتساب ✓'
            : 'تم نسخ ملخص الشهر للواتساب ✓',
        );
        onClose();
      }
    } catch {
      onToast('تعذر مشاركة أو نسخ الملخص');
    }
  };

  const handleExportPdf = async () => {
    setBusyAction('pdf');
    try {
      const { exportMonthToPdf } = await importWithChunkRecovery(
        () => import('../utils/exportPdf'),
      );
      const result = await exportMonthToPdf(data);
      if (result === 'shared') {
        onToast('تمت مشاركة ملف PDF ✓');
        onClose();
      } else if (result === 'downloaded') {
        onToast('تم حفظ ملف PDF بنجاح ✓');
        onClose();
      }
    } catch {
      onToast('تعذر إنشاء ملف PDF');
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportXlsx = async () => {
    setBusyAction('xlsx');
    try {
      const { exportMonthToXlsx } = await importWithChunkRecovery(
        () => import('../utils/exportXlsx'),
      );
      const result = await exportMonthToXlsx(data);
      if (result === 'shared') {
        onToast('تمت مشاركة ملف Excel ✓');
        onClose();
      } else if (result === 'downloaded') {
        onToast('تم حفظ ملف Excel (.xlsx) بنجاح ✓');
        onClose();
      }
    } catch {
      onToast('تعذر إنشاء ملف Excel');
    } finally {
      setBusyAction(null);
    }
  };

  const handlePrintPage = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 180);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تصدير ومشاركة ملخص الشهر"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up safe-bottom max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Share2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                مشاركة وتصدير التقرير
              </h3>
              <p className="text-xs font-medium text-slate-500">
                ملخص شهر {monthTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Options */}
        <div className="mt-4 space-y-3">
          {/* WhatsApp Summary */}
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#059669] text-white shadow-xs">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-slate-900">
                  ملخص الواتساب النصي
                </p>
                <p className="text-xs text-slate-500">
                  رسالة منسقة بالإجمالي ونسب كل بند جاهزة للإرسال
                </p>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-1 rounded-xl bg-white/80 p-1 ring-1 ring-emerald-200/70">
              <button
                type="button"
                onClick={() => setWhatsAppPeriod('monthly')}
                className={`rounded-lg py-1.5 text-[11px] font-extrabold transition-colors ${
                  whatsAppPeriod === 'monthly'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ملخص الشهر
              </button>
              <button
                type="button"
                onClick={() => setWhatsAppPeriod('weekly')}
                className={`rounded-lg py-1.5 text-[11px] font-extrabold transition-colors ${
                  whatsAppPeriod === 'weekly'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ملخص آخر 7 أيام
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={handleWhatsAppShare}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#059669] py-2.5 text-xs font-extrabold text-white shadow-xs hover:bg-emerald-700 active:scale-95 disabled:opacity-60"
              >
                <Share2 className="h-4 w-4" />
                <span>مشاركة الآن</span>
              </button>

              <button
                type="button"
                disabled={busyAction !== null}
                onClick={handleCopyOnly}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-extrabold text-emerald-800 ring-1 ring-emerald-300 hover:bg-emerald-50 active:scale-95 disabled:opacity-60"
              >
                <Copy className="h-4 w-4" />
                <span>نسخ النص</span>
              </button>
            </div>
          </div>

          {/* Export PDF */}
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleExportPdf}
            className="flex w-full items-center gap-3.5 rounded-2xl border border-rose-200/80 bg-rose-50/45 p-3.5 text-right transition-colors hover:bg-rose-50 active:scale-[0.99] disabled:opacity-60"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-xs">
              {busyAction === 'pdf' ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <FileText className="h-5 w-5" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-slate-900">
                تصدير / حفظ كملف PDF
              </p>
              <p className="text-xs text-slate-500">
                تقرير منسق بالملخص وتفاصيل البنود وسجل العمليات للمشاركة أو الحفظ
              </p>
            </div>
          </button>

          {/* Export Excel (XLSX) */}
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleExportXlsx}
            className="flex w-full items-center gap-3.5 rounded-2xl border border-teal-200/80 bg-teal-50/45 p-3.5 text-right transition-colors hover:bg-teal-50 active:scale-[0.99] disabled:opacity-60"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-xs">
              {busyAction === 'xlsx' ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <FileSpreadsheet className="h-5 w-5" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-slate-900">
                تصدير / حفظ كملف Excel (.xlsx)
              </p>
              <p className="text-xs text-slate-500">
                ملف إكسل بصفحتين: ملخص الشهر + جدول العمليات الكامل بالعربي
              </p>
            </div>
          </button>

          {/* Selectable Print / Browser Save PDF */}
          {!isNative && (
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={handlePrintPage}
              className="flex w-full items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-right transition-colors hover:bg-slate-100 active:scale-[0.99]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-700 text-white">
                <Printer className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-slate-900">
                  طباعة أو حفظ PDF بنص قابل للبحث
                </p>
                <p className="text-xs text-slate-500">
                  يستخدم محرك طباعة المتصفح لإخراج نص عربي قابل للتحديد والنسخ
                </p>
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
