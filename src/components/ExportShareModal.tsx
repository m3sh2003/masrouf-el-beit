import { useState } from 'react';
import {
  Copy,
  FileSpreadsheet,
  FileText,
  Loader2,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';
import type { MonthlyExportData } from '../utils/exportReports';
import { markBackupCompleted } from '../db/database';
import { formatMonthArabic, generateWhatsAppSummary } from '../utils/format';

interface ExportShareModalProps {
  isOpen: boolean;
  data: MonthlyExportData;
  onClose: () => void;
  onToast: (message: string) => void;
}

export function ExportShareModal({
  isOpen,
  data,
  onClose,
  onToast,
}: ExportShareModalProps) {
  const [busyAction, setBusyAction] = useState<'pdf' | 'xlsx' | null>(null);

  if (!isOpen) return null;

  const monthTitle = formatMonthArabic(data.monthKey);

  const buildSummaryText = () =>
    generateWhatsAppSummary({
      monthKey: data.monthKey,
      monthIncome: data.monthIncome,
      carriedOver: data.carriedOver,
      carryOverEnabled: data.carryOverEnabled,
      totalSpent: data.totalSpent,
      remaining: data.remaining,
      savingsBalance: data.savingsBalance,
      currencySymbol: data.currencySymbol,
      categoriesBreakdown: data.breakdown,
    });

  const copySummaryToClipboard = async (text: string) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyOnly = async () => {
    try {
      await copySummaryToClipboard(buildSummaryText());
      onToast('تم نسخ ملخص الشهر للواتساب ✓');
      onClose();
    } catch {
      onToast('تعذر نسخ الملخص');
    }
  };

  const handleWhatsAppShare = async () => {
    const text = buildSummaryText();
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `ملخص مصروف البيت - ${monthTitle}`,
          text,
        });
        onClose();
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }
    await handleCopyOnly();
  };

  const handleExportPdf = async () => {
    setBusyAction('pdf');
    try {
      const { exportMonthToPdf } = await import('../utils/exportReports');
      const result = await exportMonthToPdf(data);
      if (result === 'shared') {
        await markBackupCompleted();
        onToast('تمت مشاركة ملف PDF ✓');
        onClose();
      } else if (result === 'downloaded') {
        await markBackupCompleted();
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
      const { exportMonthToXlsx } = await import('../utils/exportReports');
      const result = await exportMonthToXlsx(data);
      if (result === 'shared') {
        await markBackupCompleted();
        onToast('تمت مشاركة ملف Excel ✓');
        onClose();
      } else if (result === 'downloaded') {
        await markBackupCompleted();
        onToast('تم حفظ ملف Excel (.xlsx) بنجاح ✓');
        onClose();
      }
    } catch {
      onToast('تعذر إنشاء ملف Excel');
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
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
                تقرير منسق بالملخص وتفاصيل البنود وسجل العمليات للطباعة أو المشاركة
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
        </div>
      </div>
    </div>
  );
}
