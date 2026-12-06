import { useState } from 'react';
import {
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Plus,
  Trash2,
} from 'lucide-react';
import type { ExpenseCategory } from '../constants/categories';
import {
  SETTINGS_KEYS,
  setSetting,
  type RecurringBill,
  type Transaction,
} from '../db/database';
import {
  formatEGP,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../utils/format';
import type { BillDuePrediction } from '../utils/insights';
import { computeBillPaymentStatuses } from '../utils/summary';

interface RecurringBillsCardProps {
  bills: RecurringBill[];
  monthTransactions: Transaction[];
  allTransactions?: Transaction[];
  categories: ExpenseCategory[];
  duePredictions?: Map<string, BillDuePrediction>;
  privacyMode: boolean;
  currencySymbol: string;
  onPayBill: (bill: RecurringBill) => void;
  onToast: (msg: string) => void;
}

export function RecurringBillsCard({
  bills,
  monthTransactions,
  allTransactions = [],
  categories,
  duePredictions,
  privacyMode,
  currencySymbol,
  onPayBill,
  onToast,
}: RecurringBillsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategoryId, setNewCategoryId] = useState(
    categories.find((c) => c.id === 'bills')?.id ?? categories[0]?.id ?? 'bills',
  );
  const [newDefaultAmt, setNewDefaultAmt] = useState('');
  const [confirmDeleteBillId, setConfirmDeleteBillId] = useState<string | null>(null);

  const computedStatuses = computeBillPaymentStatuses({
    bills,
    monthTransactions,
    historicalTransactions: allTransactions,
  });

  const billStatuses = computedStatuses.map((s) => ({
    ...s,
    isPaid: s.status === 'paid' || s.status === 'overpaid',
    isPartial: s.status === 'partial',
    dueHint: s.status === 'unpaid' ? duePredictions?.get(s.bill.id) : undefined,
  }));

  const paidCount = billStatuses.filter((b) => b.isPaid).length;

  const handleAddBill = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      onToast('اكتبي اسم الالتزام أولاً');
      return;
    }
    const parsedAmt = parseNumericInput(newDefaultAmt);
    const nextBill: RecurringBill = {
      id: `bill_${Date.now()}`,
      name: trimmed,
      categoryId: newCategoryId,
      defaultAmount: Number.isFinite(parsedAmt) && parsedAmt > 0 ? parsedAmt : undefined,
    };
    await setSetting(SETTINGS_KEYS.RECURRING_BILLS, [...bills, nextBill]);
    setNewName('');
    setNewDefaultAmt('');
    setIsAdding(false);
    onToast('تمت إضافة الالتزام الشهري ✓');
  };

  const handleDeleteBill = async (id: string) => {
    await setSetting(
      SETTINGS_KEYS.RECURRING_BILLS,
      bills.filter((b) => b.id !== id),
    );
    setConfirmDeleteBillId(null);
    onToast('تم حذف الالتزام');
  };

  return (
    <section
      aria-label="الالتزامات الشهرية الثابتة"
      className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 text-right"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <CalendarCheck2 className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">
              الالتزامات الشهرية الثابتة
            </h2>
            <p className="text-[11px] font-medium text-slate-500">
              تم تسجيل {paidCount} من {bills.length} هذا الشهر
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`tabular-nums-clean rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
              bills.length > 0 && paidCount === bills.length
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-800'
            }`}
          >
            {paidCount}/{bills.length}
          </span>
          {expanded ? (
            <ChevronUp className="h-4.5 w-4.5 text-slate-400" />
          ) : (
            <ChevronDown className="h-4.5 w-4.5 text-slate-400" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="mt-3.5 space-y-2 border-t border-slate-100 pt-3">
          {billStatuses.map(({ bill, isPaid, isPartial, paymentCount, paidAmount, remainingAmount, dueHint }) => (
            <div
              key={bill.id}
              className={`flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 ring-1 ${
                isPaid
                  ? 'bg-emerald-50/50 ring-emerald-200/80'
                  : isPartial || dueHint
                    ? 'bg-amber-50/60 ring-amber-200/80'
                    : 'bg-slate-50/70 ring-slate-200/70'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                {isPaid ? (
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                ) : (
                  <Circle
                    className={`h-4.5 w-4.5 shrink-0 ${
                      isPartial ? 'text-amber-500' : 'text-slate-400'
                    }`}
                  />
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="truncate text-xs font-bold text-slate-800">
                      {bill.name}
                    </p>
                    {isPartial && (
                      <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                        دفع جزئي
                      </span>
                    )}
                    {dueHint && (
                      <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                        ميعادها المعتاد
                      </span>
                    )}
                  </div>
                  {isPaid ? (
                    <p className="tabular-nums-clean text-[11px] font-semibold text-emerald-700">
                      {paymentCount > 1
                        ? `مدفوع (${paymentCount} دفعات): `
                        : 'مدفوع: '}
                      {privacyMode
                        ? `•••• ${currencySymbol}`
                        : formatEGP(paidAmount, currencySymbol)}
                    </p>
                  ) : isPartial ? (
                    <p className="tabular-nums-clean text-[11px] font-semibold text-amber-800">
                      مدفوع{' '}
                      {privacyMode
                        ? `••••`
                        : formatEGP(paidAmount, currencySymbol)}{' '}
                      — متبقي{' '}
                      {privacyMode
                        ? `•••• ${currencySymbol}`
                        : formatEGP(remainingAmount, currencySymbol)}
                    </p>
                  ) : bill.defaultAmount ? (
                    <p className="tabular-nums-clean text-[11px] text-slate-400">
                      المعتاد:{' '}
                      {privacyMode
                        ? `•••• ${currencySymbol}`
                        : formatEGP(bill.defaultAmount, currencySymbol)}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onPayBill(
                      isPartial && remainingAmount > 0
                        ? { ...bill, defaultAmount: remainingAmount }
                        : bill,
                    )
                  }
                  className={
                    isPaid
                      ? 'rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-50 active:scale-95'
                      : isPartial
                        ? 'rounded-xl bg-amber-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white active:scale-95'
                        : 'rounded-xl bg-[#0F766E] px-2.5 py-1.5 text-[11px] font-extrabold text-white active:scale-95'
                  }
                >
                  {isPaid ? '+ دفعة' : isPartial ? 'استكمال' : 'تسجيل الدفع'}
                </button>
                {confirmDeleteBillId === bill.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleDeleteBill(bill.id)}
                      className="rounded-lg bg-rose-600 px-2 py-1 text-[10px] font-extrabold text-white active:scale-95"
                    >
                      تأكيد الحذف
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteBillId(null)}
                      className="rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200"
                    >
                      إلغاء
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteBillId(bill.id)}
                    aria-label={`حذف ${bill.name}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}

          {isAdding ? (
            <form
              onSubmit={handleAddBill}
              className="space-y-2 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200"
            >
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="اسم الالتزام (مثال: اشتراك الجيم)"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newCategoryId}
                  onChange={(e) => setNewCategoryId(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 focus:border-teal-600 focus:outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  inputMode="decimal"
                  value={newDefaultAmt}
                  onChange={(e) =>
                    setNewDefaultAmt(sanitizeLiveNumericInput(e.target.value))
                  }
                  placeholder="المبلغ المعتاد (اختياري)"
                  className="tabular-nums-clean rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-teal-700 py-2 text-xs font-extrabold text-white active:scale-95"
                >
                  إضافة
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-600 ring-1 ring-slate-200"
                >
                  إلغاء
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>إضافة التزام شهري جديد</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
