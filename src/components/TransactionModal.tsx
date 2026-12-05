import { useCallback, useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { CalendarClock, Check, PiggyBank, Plus, Trash2, Wallet, X } from 'lucide-react';
import {
  getCategoryIcon,
  PAYMENT_METHODS,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import type { CurrencyOption } from '../constants/currencies';
import {
  addTransaction,
  db,
  deleteTransaction,
  toMonthKeyFromIso,
  updateTransaction,
  type Transaction,
  type TransactionType,
} from '../db/database';
import { useModalBehavior } from '../hooks/useModalBehavior';
import {
  evaluateAmountExpression,
  formatDateTimeFullArabic,
  formatEGP,
  formatMonthArabic,
  fromLocalDateTimeInputValue,
  normalizeNumericInput,
  toLocalDateTimeInputValue,
} from '../utils/format';
import { computeSavingsBalanceAt } from '../utils/summary';

export interface QuickNoteSuggestion {
  note: string;
  categoryId?: string;
  paymentMethod?: string;
}

interface TransactionModalProps {
  isOpen: boolean;
  mode: TransactionType;
  categories: ExpenseCategory[];
  editingTransaction: Transaction | null;
  initialCategoryId?: string | null;
  initialPaymentMethod?: string | null;
  initialNote?: string | null;
  initialAmount?: number | null;
  initialRecurringBillId?: string | null;
  quickNotes?: QuickNoteSuggestion[];
  availableSavings: number;
  currency: CurrencyOption;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onDeleted?: (deletedTx: Transaction) => void;
}

export function TransactionModal({
  isOpen,
  mode,
  categories,
  editingTransaction,
  initialCategoryId,
  initialPaymentMethod,
  initialNote,
  initialAmount,
  initialRecurringBillId,
  quickNotes = [],
  availableSavings,
  currency,
  onClose,
  onSuccess,
  onDeleted,
}: TransactionModalProps) {
  const isEditing = Boolean(editingTransaction?.id);
  const activeType: TransactionType = editingTransaction?.type ?? mode;

  const [amountText, setAmountText] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0]);
  const [note, setNote] = useState('');
  const [activeRecurringBillId, setActiveRecurringBillId] = useState<
    string | undefined
  >(undefined);
  const [dateTimeLocal, setDateTimeLocal] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const amountInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    if (editingTransaction) {
      setAmountText(String(editingTransaction.amount));
      setCategoryId(editingTransaction.categoryId ?? categories[0]?.id ?? '');
      setPaymentMethod(editingTransaction.paymentMethod ?? PAYMENT_METHODS[0]);
      setNote(editingTransaction.note ?? '');
      setActiveRecurringBillId(editingTransaction.recurringBillId);
      setDateTimeLocal(toLocalDateTimeInputValue(editingTransaction.timestamp));
      setShowDatePicker(true);
    } else {
      setAmountText(initialAmount && initialAmount > 0 ? String(initialAmount) : '');
      setCategoryId(initialCategoryId || categories[0]?.id || '');
      setPaymentMethod(initialPaymentMethod || PAYMENT_METHODS[0]);
      setNote(initialNote || '');
      setActiveRecurringBillId(initialRecurringBillId || undefined);
      setDateTimeLocal(toLocalDateTimeInputValue(new Date().toISOString()));
      setShowDatePicker(mode === 'income');
    }

    setConfirmDelete(false);
    setConfirmDiscard(false);
    setErrorMsg(null);
    setIsSaving(false);

    if (!editingTransaction) {
      const timer = setTimeout(() => {
        amountInputRef.current?.focus();
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [
    isOpen,
    editingTransaction,
    mode,
    categories,
    initialCategoryId,
    initialPaymentMethod,
    initialNote,
    initialAmount,
    initialRecurringBillId,
  ]);

  const isExpense = activeType === 'expense';
  const isSavingsDeposit = isExpense && categoryId === SAVINGS_CATEGORY_ID;
  const isSavingsWithdraw =
    !isExpense && paymentMethod === SAVINGS_WITHDRAW_METHOD;

  const allTxsForSavings = useLiveQuery(
    () =>
      isOpen && isSavingsWithdraw
        ? db.transactions.toArray()
        : Promise.resolve<Transaction[] | undefined>(undefined),
    [isOpen, isSavingsWithdraw],
  );

  const currentIsoPreview = fromLocalDateTimeInputValue(dateTimeLocal);

  const maxWithdrawableSavings =
    allTxsForSavings !== undefined
      ? computeSavingsBalanceAt(
          allTxsForSavings,
          currentIsoPreview,
          editingTransaction?.id,
        )
      : editingTransaction?.type === 'income' &&
          editingTransaction.paymentMethod === SAVINGS_WITHDRAW_METHOD
        ? availableSavings + editingTransaction.amount
        : availableSavings;

  const isDirty = isEditing
    ? amountText.trim() !== String(editingTransaction?.amount ?? '') ||
      note.trim() !== (editingTransaction?.note ?? '').trim()
    : amountText.trim() !==
        (initialAmount && initialAmount > 0 ? String(initialAmount) : '') ||
      note.trim() !== (initialNote ?? '').trim();

  const handleAttemptClose = useCallback(() => {
    if (isSaving) return;
    if (isDirty && !confirmDiscard) {
      setConfirmDiscard(true);
      return;
    }
    onClose();
  }, [isSaving, isDirty, confirmDiscard, onClose]);

  useModalBehavior(isOpen, handleAttemptClose);

  if (!isOpen) return null;

  const hasPlusExpr = amountText.includes('+');
  const evaluatedSum = evaluateAmountExpression(amountText);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = normalizeNumericInput(e.target.value, isExpense);
    setAmountText(cleaned);
    if (confirmDiscard) setConfirmDiscard(false);
    if (errorMsg) setErrorMsg(null);
  };

  const saveEntry = async (keepOpenForNext: boolean) => {
    const parsedAmount = evaluateAmountExpression(amountText);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setErrorMsg('اكتبي مبلغ صحيح أكبر من صفر');
      amountInputRef.current?.focus();
      return;
    }

    if (isExpense && !categoryId) {
      setErrorMsg('اختاري بند المصروف أولاً');
      return;
    }

    setIsSaving(true);
    setErrorMsg(null);

    try {
      const isoTimestamp = fromLocalDateTimeInputValue(dateTimeLocal);

      if (isSavingsWithdraw) {
        const latestTxs = await db.transactions.toArray();
        const exactAvailable = computeSavingsBalanceAt(
          latestTxs,
          isoTimestamp,
          editingTransaction?.id,
        );
        if (parsedAmount > exactAvailable) {
          setErrorMsg(
            exactAvailable <= 0
              ? `رصيد التحويش في هذا التاريخ هو 0 ${currency.symbol} — أضيفي تحويشاً قبله أولاً`
              : `الحد الأقصى المتاح للسحب في هذا التاريخ هو ${formatEGP(exactAvailable, currency.symbol)}`,
          );
          setIsSaving(false);
          amountInputRef.current?.focus();
          return;
        }
      }

      if (isEditing && editingTransaction?.id !== undefined) {
        const nextMonthKey = toMonthKeyFromIso(isoTimestamp);
        await updateTransaction(editingTransaction.id, {
          type: activeType,
          amount: parsedAmount,
          categoryId: isExpense ? categoryId : undefined,
          paymentMethod: !isExpense ? paymentMethod : undefined,
          recurringBillId: isExpense ? activeRecurringBillId : undefined,
          note,
          timestamp: isoTimestamp,
        });
        onSuccess(
          nextMonthKey !== editingTransaction.monthKey
            ? `تم حفظ التعديلات ونقل العملية لشهر ${formatMonthArabic(nextMonthKey)} ✓`
            : 'تم حفظ التعديلات بنجاح ✓',
        );
        onClose();
        return;
      }

      await addTransaction({
        type: activeType,
        amount: parsedAmount,
        categoryId: isExpense ? categoryId : undefined,
        paymentMethod: !isExpense ? paymentMethod : undefined,
        recurringBillId: isExpense ? activeRecurringBillId : undefined,
        note,
        timestamp: isoTimestamp,
      });

      if (keepOpenForNext && isExpense) {
        onSuccess('تم حفظ المصروف — سجلي اللي بعده ✓');
        setAmountText('');
        setNote('');
        setActiveRecurringBillId(undefined);
        setConfirmDiscard(false);
        setIsSaving(false);
        setTimeout(() => {
          amountInputRef.current?.focus();
        }, 40);
        return;
      }

      onSuccess(
        isSavingsDeposit
          ? 'تم حجز المبلغ في صندوق التحويش ✓'
          : isSavingsWithdraw
            ? 'تم السحب من التحويش وإضافته للرصيد ✓'
            : isExpense
              ? 'تم تسجيل المصروف بنجاح ✓'
              : 'تمت إضافة الرصيد بنجاح ✓',
      );
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'حدث خطأ أثناء الحفظ');
      setIsSaving(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void saveEntry(false);
  };

  const handleDelete = async () => {
    if (!editingTransaction?.id) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    setIsSaving(true);
    try {
      const deletedCopy: Transaction = { ...editingTransaction };
      await deleteTransaction(editingTransaction.id);
      if (onDeleted) {
        onDeleted(deletedCopy);
      } else {
        onSuccess('تم حذف العملية بنجاح');
      }
      onClose();
    } catch {
      setErrorMsg('تعذر حذف العملية');
      setIsSaving(false);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isExpense ? 'تسجيل مصروف' : 'استلام مصروف'}
      onClick={handleAttemptClose}
    >
      <div
        className="animate-sheet-up safe-bottom max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle */}
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        {/* Unsaved Changes Guard Banner */}
        {confirmDiscard && (
          <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-3">
            <span className="text-xs font-bold text-amber-900">
              يوجد بيانات غير محفوظة — إغلاق بدون حفظ؟
            </span>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-extrabold text-white active:scale-95"
              >
                إغلاق
              </button>
              <button
                type="button"
                onClick={() => setConfirmDiscard(false)}
                className="rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200"
              >
                متابعة
              </button>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                isExpense
                  ? 'bg-teal-50 text-teal-700'
                  : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              <Wallet className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {isEditing
                  ? isExpense
                    ? 'تعديل المصروف'
                    : 'تعديل المبلغ المستلم'
                  : isSavingsDeposit
                    ? 'حجز مبلغ للتحويش والادخار'
                    : isSavingsWithdraw
                      ? 'سحب من صندوق التحويش'
                      : isExpense
                        ? 'تسجيل مصروف جديد'
                        : 'استلام مصروف (إضافة رصيد)'}
              </h3>
              <p className="text-xs text-slate-500">
                {isSavingsDeposit
                  ? 'يُخصم من متاح الشهر ويُضاف إلى رصيد التحويش المتراكم'
                  : isSavingsWithdraw
                    ? 'يُخصم من التحويش ويُضاف إلى رصيد الشهر الحالي'
                    : isExpense
                      ? 'اكتبي المبلغ (أو اجمعي مثل 35+40) واختاري البند'
                      : 'سجلي المبلغ اللي استلمتيه مع الطريقة والوقت'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAttemptClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Amount Input */}
          <div
            className={`rounded-2xl border-2 p-3.5 transition-colors ${
              errorMsg
                ? 'border-rose-400 bg-rose-50/40'
                : isExpense
                  ? 'border-teal-600/25 bg-teal-50/30 focus-within:border-teal-600'
                  : 'border-emerald-600/25 bg-emerald-50/30 focus-within:border-emerald-600'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="tx-amount"
                className="block text-xs font-bold text-slate-500"
              >
                {isExpense
                  ? `المبلغ المدفوع (${currency.symbol})`
                  : `المبلغ المستلم (${currency.symbol})`}
              </label>
              {isExpense && (
                <button
                  type="button"
                  onClick={() => {
                    if (amountText && !amountText.endsWith('+')) {
                      setAmountText((prev) => `${prev}+`);
                    }
                    amountInputRef.current?.focus();
                  }}
                  className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-bold text-teal-800 ring-1 ring-teal-200 active:scale-95"
                >
                  {hasPlusExpr ? '+ رقم آخر' : '+ جمع أكثر من طلب'}
                </button>
              )}
            </div>

            <div className="mt-1 flex items-center gap-2">
              <input
                ref={amountInputRef}
                id="tx-amount"
                type="text"
                inputMode="decimal"
                maxLength={24}
                placeholder={isExpense ? '0 أو 35+40' : '0'}
                value={amountText}
                onChange={handleAmountChange}
                className="tabular-nums-clean w-full bg-transparent text-3xl font-extrabold text-slate-900 placeholder:text-slate-300 focus:outline-none"
              />
              <span className="shrink-0 rounded-xl bg-white px-3 py-1.5 text-sm font-extrabold text-slate-600 shadow-xs ring-1 ring-slate-200/70">
                {currency.symbol}
              </span>
            </div>

            {hasPlusExpr && (
              <div className="mt-2 flex items-center justify-between rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold ring-1 ring-teal-200/80">
                <span className="text-slate-500">حاسبة السوق السريعة:</span>
                {Number.isFinite(evaluatedSum) ? (
                  <span className="tabular-nums-clean font-extrabold text-teal-800">
                    المجموع: {formatEGP(evaluatedSum, currency.symbol)}
                  </span>
                ) : (
                  <span className="text-amber-700">أكملي الرقم بعد علامة +</span>
                )}
              </div>
            )}
          </div>

          {errorMsg && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
              {errorMsg}
            </p>
          )}

          {/* Quick Banknote Amount Chips */}
          {!isEditing && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-400">مبالغ سريعة:</span>
              {(isExpense ? currency.expensePresets : currency.incomePresets).map(
                (preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmountText(String(preset));
                      if (confirmDiscard) setConfirmDiscard(false);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    className={`tabular-nums-clean rounded-xl px-2.5 py-1 text-xs font-extrabold transition-colors active:scale-95 ${
                      amountText === String(preset)
                        ? isExpense
                          ? 'bg-teal-600 text-white'
                          : 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {preset}
                  </button>
                ),
              )}
            </div>
          )}

          {/* Expense Category Grid OR Income Payment Method Chips */}
          {isExpense ? (
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-600">
                بند المصروف
              </label>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {categories.map((cat) => {
                  const Icon = getCategoryIcon(cat.icon);
                  const selected = categoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setCategoryId(cat.id);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      className={`relative flex flex-col items-center justify-center gap-1.5 rounded-2xl p-2.5 text-center transition-all active:scale-95 ${
                        selected
                          ? 'bg-teal-50 ring-2 ring-teal-600 shadow-xs'
                          : 'bg-slate-50/90 ring-1 ring-slate-200/70 hover:bg-slate-100'
                      }`}
                    >
                      {selected && (
                        <span className="absolute top-1.5 left-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-teal-600 text-white">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      )}
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: cat.softBg,
                          color: cat.textColor,
                        }}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="line-clamp-2 text-[11px] leading-tight font-bold text-slate-800">
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div>
              <label className="mb-2 block text-xs font-bold text-slate-600">
                طريقة الاستلام
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENT_METHODS.map((method) => {
                  const selected = paymentMethod === method;
                  const isSavingsOption = method === SAVINGS_WITHDRAW_METHOD;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => {
                        setPaymentMethod(method);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      className={`flex items-center justify-center gap-1.5 rounded-2xl px-3 py-3 text-xs font-bold transition-all active:scale-95 ${
                        isSavingsOption ? 'col-span-2' : ''
                      } ${
                        selected
                          ? isSavingsOption
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-emerald-600 text-white shadow-sm'
                          : isSavingsOption
                            ? 'bg-blue-50 text-blue-800 ring-1 ring-blue-200 hover:bg-blue-100'
                            : 'bg-slate-50 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {selected ? (
                        <Check className="h-3.5 w-3.5 shrink-0" />
                      ) : isSavingsOption ? (
                        <PiggyBank className="h-3.5 w-3.5 shrink-0" />
                      ) : null}
                      <span className="truncate">{method}</span>
                    </button>
                  );
                })}
              </div>

              {isSavingsWithdraw && (
                <div className="mt-2 flex items-center justify-between rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800 ring-1 ring-blue-200">
                  <span>رصيد التحويش المتاح في هذا التاريخ:</span>
                  <span className="tabular-nums-clean font-extrabold">
                    {formatEGP(Math.max(0, maxWithdrawableSavings), currency.symbol)}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Note Input + 1-Tap Quick Notes */}
          <div>
            <label
              htmlFor="tx-note"
              className="mb-1.5 block text-xs font-bold text-slate-600"
            >
              ملاحظة (اختياري)
            </label>
            <input
              id="tx-note"
              type="text"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                if (confirmDiscard) setConfirmDiscard(false);
              }}
              placeholder={
                isSavingsDeposit
                  ? 'مثال: تحويش من مصروف الأسبوع'
                  : isSavingsWithdraw
                    ? 'مثال: سحب لمصاريف طارئة'
                    : isExpense
                      ? 'مثال: فرخة وخضار من السوق'
                      : 'مثال: مصروف الأسبوع الأول'
              }
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none"
            />
            {quickNotes.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {quickNotes.map((item) => {
                  const isActive = note.trim() === item.note;
                  return (
                    <button
                      key={item.note}
                      type="button"
                      onClick={() => {
                        setNote(item.note);
                        if (isExpense && item.categoryId) {
                          setCategoryId(item.categoryId);
                        } else if (!isExpense && item.paymentMethod) {
                          setPaymentMethod(item.paymentMethod);
                        }
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors active:scale-95 ${
                        isActive
                          ? 'bg-teal-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {item.note}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Date & Time Picker */}
          <div className="rounded-2xl bg-slate-50/80 p-3 ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => setShowDatePicker((prev) => !prev)}
              className="flex w-full items-center justify-between gap-2 text-xs font-bold text-slate-600"
            >
              <span className="flex items-center gap-1.5">
                <CalendarClock className="h-4 w-4 text-teal-700" />
                <span>
                  {!isEditing && !showDatePicker
                    ? 'الوقت: الآن — اضغطي للتعديل'
                    : `الوقت: ${formatDateTimeFullArabic(currentIsoPreview)}`}
                </span>
              </span>
              <span className="text-teal-700">
                {showDatePicker ? 'إخفاء' : 'تعديل'}
              </span>
            </button>

            {showDatePicker && (
              <div className="mt-2.5">
                <input
                  type="datetime-local"
                  value={dateTimeLocal}
                  onChange={(e) => setDateTimeLocal(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Primary Save Button */}
          <button
            type="submit"
            disabled={isSaving}
            className={`flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-extrabold text-white shadow-md transition-all active:scale-[0.98] disabled:opacity-60 ${
              isExpense
                ? 'bg-[#0F766E] hover:bg-teal-800 shadow-teal-900/15'
                : 'bg-[#059669] hover:bg-emerald-700 shadow-emerald-900/15'
            }`}
          >
            <Check className="h-5 w-5" />
            <span>
              {isEditing
                ? 'حفظ التعديلات'
                : isSavingsDeposit
                  ? 'حجز في التحويش'
                  : isSavingsWithdraw
                    ? 'سحب وإضافة للرصيد'
                    : isExpense
                      ? 'حفظ المصروف'
                      : 'إضافة للرصيد'}
            </span>
          </button>

          {/* Secondary Save & Add Another Button (New Expense Only) */}
          {!isEditing && isExpense && (
            <button
              type="button"
              disabled={isSaving}
              onClick={() => void saveEntry(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-teal-200 bg-teal-50/70 py-3 text-sm font-extrabold text-teal-800 hover:bg-teal-100/70 active:scale-[0.98] disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              <span>حفظ وإضافة مصروف آخر</span>
            </button>
          )}

          {/* Delete button when editing */}
          {isEditing && (
            <div className="pt-1">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-rose-200 bg-rose-50/70 py-3 text-sm font-bold text-rose-700 hover:bg-rose-100 active:scale-[0.98]"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>حذف العملية</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 rounded-2xl border border-rose-300 bg-rose-50 p-2">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleDelete}
                    className="flex-1 rounded-xl bg-rose-600 py-2.5 text-sm font-extrabold text-white active:scale-95"
                  >
                    تأكيد الحذف نهائياً
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-700 ring-1 ring-slate-200 active:scale-95"
                  >
                    إلغاء
                  </button>
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
