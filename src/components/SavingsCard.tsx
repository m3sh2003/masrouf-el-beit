import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownToLine,
  Check,
  ChevronDown,
  ChevronUp,
  Pencil,
  PiggyBank,
  Plus,
  Target,
  Trash2,
} from 'lucide-react';
import { SETTINGS_KEYS, setSetting, type SavingsGoal } from '../db/database';
import {
  formatEGP,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../utils/format';
import type { GoalEtaResult } from '../utils/insights';

interface SavingsCardProps {
  savingsBalance: number;
  monthAdded: number;
  monthWithdrawn: number;
  savingsGoal: SavingsGoal | null;
  goalEta?: GoalEtaResult | null;
  privacyMode: boolean;
  currencySymbol: string;
  onAddToSavings: () => void;
  onWithdrawFromSavings: () => void;
  onToast: (msg: string) => void;
}

export function SavingsCard({
  savingsBalance,
  monthAdded,
  monthWithdrawn,
  savingsGoal,
  goalEta,
  privacyMode,
  currencySymbol,
  onAddToSavings,
  onWithdrawFromSavings,
  onToast,
}: SavingsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalTitle, setGoalTitle] = useState(savingsGoal?.title ?? '');
  const [goalTarget, setGoalTarget] = useState(
    savingsGoal?.targetAmount ? String(savingsGoal.targetAmount) : '',
  );

  const mask = (amt: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amt, currencySymbol);

  const openGoalEditor = () => {
    setGoalTitle(savingsGoal?.title ?? '');
    setGoalTarget(
      savingsGoal?.targetAmount ? String(savingsGoal.targetAmount) : '',
    );
    setEditingGoal(true);
  };

  const handleSaveGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseNumericInput(goalTarget);
    if (!Number.isFinite(amount) || amount <= 0) {
      onToast('اكتبي مبلغ هدف صحيح أكبر من صفر');
      return;
    }
    const title = goalTitle.trim() || 'هدف التحويش';
    await setSetting<SavingsGoal>(SETTINGS_KEYS.SAVINGS_GOAL, {
      title,
      targetAmount: Math.round(amount * 100) / 100,
    });
    setEditingGoal(false);
    onToast('تم حفظ هدف التحويش ✓');
  };

  const handleClearGoal = async () => {
    await setSetting<SavingsGoal | null>(SETTINGS_KEYS.SAVINGS_GOAL, null);
    setEditingGoal(false);
    onToast('تم مسح هدف التحويش');
  };

  const hasDeficit = savingsBalance < 0;
  const deficitAmount = Math.abs(savingsBalance);
  const goalPct =
    savingsGoal && savingsGoal.targetAmount > 0
      ? Math.max(0, Math.min(100, Math.round((savingsBalance / savingsGoal.targetAmount) * 100)))
      : 0;
  const remainingForGoal = savingsGoal
    ? Math.max(0, savingsGoal.targetAmount - Math.max(0, savingsBalance))
    : 0;

  return (
    <section
      aria-label="صندوق التحويش والادخار"
      className={`rounded-3xl bg-white p-4 shadow-sm ring-1 ${
        hasDeficit ? 'ring-rose-300' : 'ring-blue-900/10'
      }`}
    >
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 text-right"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
              hasDeficit ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-700'
            }`}
          >
            <PiggyBank className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold text-slate-900">
              صندوق التحويش والادخار
            </h2>
            <p
              className={`truncate text-[11px] font-medium ${
                hasDeficit ? 'font-bold text-rose-600' : 'text-slate-500'
              }`}
            >
              {hasDeficit
                ? `عجز في التحويش بمقدار ${mask(deficitAmount)}`
                : savingsGoal && savingsGoal.targetAmount > 0
                  ? `${savingsGoal.title} (${goalPct}%)`
                  : 'رصيد متراكم منفصل عن مصروف الشهر'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <p
            dir="ltr"
            className={`tabular-nums-clean text-base font-extrabold ${
              hasDeficit ? 'text-rose-600' : 'text-blue-700'
            }`}
          >
            {mask(savingsBalance)}
          </p>
          {expanded ? (
            <ChevronUp className="h-4.5 w-4.5 text-slate-400" />
          ) : (
            <ChevronDown className="h-4.5 w-4.5 text-slate-400" />
          )}
        </div>
      </button>

      {/* Tiny Goal Progress Preview when Collapsed */}
      {!expanded && savingsGoal && savingsGoal.targetAmount > 0 && (
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-blue-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{ width: `${goalPct}%` }}
          />
        </div>
      )}

      {/* Expanded Body */}
      {expanded && (
        <div className="mt-3 border-t border-slate-100 pt-3">
          {hasDeficit && (
            <div className="mb-3 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>
                يوجد عجز في صندوق التحويش بمقدار{' '}
                <span className="tabular-nums-clean font-extrabold">
                  {mask(deficitAmount)}
                </span>{' '}
                نتيجة تعديل أو حذف إيداع سابق.
              </span>
            </div>
          )}
          {/* Savings Goal Progress or Prompt */}
          {!editingGoal && savingsGoal && savingsGoal.targetAmount > 0 && (
            <div className="rounded-2xl bg-blue-50/60 p-2.5 ring-1 ring-blue-100">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex min-w-0 items-center gap-1.5 font-bold text-blue-900">
                  <Target className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                  <span className="truncate">{savingsGoal.title}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="tabular-nums-clean font-extrabold text-blue-700">
                    {goalPct}%
                  </span>
                  <button
                    type="button"
                    onClick={openGoalEditor}
                    aria-label="تعديل هدف التحويش"
                    className="rounded-lg p-1 text-blue-600 hover:bg-blue-100"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-blue-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-500"
                  style={{ width: `${goalPct}%` }}
                />
              </div>

              <div className="mt-1 flex items-center justify-between text-[11px] font-semibold text-blue-800/80">
                <span>الهدف: {mask(savingsGoal.targetAmount)}</span>
                <span>
                  {remainingForGoal === 0
                    ? 'تم تحقيق الهدف 🎉'
                    : `المتبقي: ${mask(remainingForGoal)}`}
                </span>
              </div>

              {goalEta && remainingForGoal > 0 && (
                <p className="mt-1.5 border-t border-blue-200/70 pt-1.5 text-[11px] font-medium text-blue-900">
                  {goalEta.weeksToGoal !== null ? (
                    <>
                      بمعدل تحويشك الحالي ({mask(goalEta.avgMonthlySavings)}/شهر) هتحققي الهدف في{' '}
                      <strong className="tabular-nums-clean font-extrabold">
                        ~{goalEta.weeksToGoal} أسبوع
                      </strong>
                      {goalEta.boostedWeeksSaved && goalEta.boostedWeeksSaved >= 1
                        ? ` — ولو زوّدتي ${mask(goalEta.boostedWeeklyExtra)} أسبوعياً هتوصلي بدري ${goalEta.boostedWeeksSaved} أسبوع`
                        : ''}
                    </>
                  ) : (
                    <>
                      لو حوّشتي{' '}
                      <strong className="tabular-nums-clean font-extrabold">
                        {mask(goalEta.boostedWeeklyExtra)}
                      </strong>{' '}
                      أسبوعياً هتحققي الهدف في{' '}
                      <strong className="tabular-nums-clean font-extrabold">
                        ~{Math.max(1, Math.ceil(remainingForGoal / goalEta.boostedWeeklyExtra))} أسبوع
                      </strong>
                    </>
                  )}
                </p>
              )}
            </div>
          )}

          {!editingGoal && !savingsGoal && (
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={openGoalEditor}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:underline"
              >
                <Target className="h-3.5 w-3.5" />
                <span>+ تحديد هدف للتحويش (اختياري)</span>
              </button>
            </div>
          )}

          {editingGoal && (
            <form
              onSubmit={handleSaveGoal}
              className="space-y-2 rounded-2xl bg-blue-50/70 p-3 ring-1 ring-blue-200"
            >
              <p className="text-xs font-extrabold text-blue-900">هدف صندوق التحويش</p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  placeholder="مثال: مصاريف العيد"
                  className="rounded-xl border border-blue-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 focus:border-blue-600 focus:outline-none"
                />
                <input
                  type="text"
                  inputMode="decimal"
                  value={goalTarget}
                  onChange={(e) =>
                    setGoalTarget(sanitizeLiveNumericInput(e.target.value))
                  }
                  placeholder="المبلغ (مثال: 10000)"
                  className="tabular-nums-clean rounded-xl border border-blue-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-blue-600 py-2 text-xs font-extrabold text-white active:scale-95"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>حفظ الهدف</span>
                </button>
                {savingsGoal && (
                  <button
                    type="button"
                    onClick={handleClearGoal}
                    aria-label="حذف الهدف"
                    className="rounded-xl bg-rose-50 px-2.5 py-2 text-rose-600 ring-1 ring-rose-200"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setEditingGoal(false)}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-600 ring-1 ring-slate-200"
                >
                  إلغاء
                </button>
              </div>
            </form>
          )}

          {(monthAdded > 0 || monthWithdrawn > 0) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {monthAdded > 0 && (
                <span className="tabular-nums-clean rounded-lg bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                  + حجز هذا الشهر: {mask(monthAdded)}
                </span>
              )}
              {monthWithdrawn > 0 && (
                <span className="tabular-nums-clean rounded-lg bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                  - سحب هذا الشهر: {mask(monthWithdrawn)}
                </span>
              )}
            </div>
          )}

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onAddToSavings}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-extrabold text-white shadow-xs hover:bg-blue-700 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span>حجز للتحويش</span>
            </button>

            <button
              type="button"
              onClick={onWithdrawFromSavings}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-50 py-2.5 text-xs font-extrabold text-blue-800 ring-1 ring-blue-200 hover:bg-blue-100 active:scale-[0.98]"
            >
              <ArrowDownToLine className="h-4 w-4" />
              <span>سحب للمصروف</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
