import { useCallback, useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  CalendarClock,
  Camera,
  Check,
  Coins,
  PiggyBank,
  Plus,
  Sparkles,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import {
  getCategoryIcon,
  PAYMENT_METHODS,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import {
  getCurrencyByCode,
  SUPPORTED_CURRENCIES,
  type CurrencyOption,
} from '../constants/currencies';
import {
  addTransaction,
  db,
  deleteReceipt,
  deleteTransaction,
  getReceipt,
  saveReceipt,
  setSetting,
  SETTINGS_KEYS,
  toMonthKeyFromIso,
  updateTransaction,
  type RecurringBill,
  type Transaction,
  type TransactionType,
  type UserClassificationRule,
} from '../db/database';
import { useModalBehavior } from '../hooks/useModalBehavior';
import {
  evaluateAmountExpression,
  formatDateTimeFullArabic,
  formatEGP,
  formatMonthArabic,
  fromLocalDateTimeInputValue,
  parseNumericInput,
  sanitizeLiveNumericInput,
  toLocalDateTimeInputValue,
} from '../utils/format';
import { compressReceiptImage } from '../utils/imageCompress';
import { computeSavingsBalanceAt } from '../utils/summary';
import type { ExpenseClassifier } from '../utils/classifier';
import {
  extractReceiptWithGemini,
  hasGeminiApiKey,
} from '../utils/geminiReceipt';
import {
  checkAmountAnomaly,
  checkDuplicateExpense,
  checkFxRateDrift,
} from '../utils/guards';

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
  recurringBills?: RecurringBill[];
  quickNotes?: QuickNoteSuggestion[];
  classifier?: ExpenseClassifier;
  allExpenseTransactions?: Transaction[];
  exchangeRateUpdatedAt?: Record<string, string>;
  classificationRules?: UserClassificationRule[];
  availableSavings: number;
  currency: CurrencyOption;
  exchangeRates: Record<string, number>;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onDeleted?: (deletedTx: Transaction, receiptBlob?: Blob) => void;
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
  recurringBills = [],
  quickNotes = [],
  classifier,
  allExpenseTransactions = [],
  exchangeRateUpdatedAt = {},
  classificationRules = [],
  availableSavings,
  currency,
  exchangeRates,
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

  // Multi-currency conversion state
  const [showFxPicker, setShowFxPicker] = useState(false);
  const [fxCurrencyCode, setFxCurrencyCode] = useState<string>(currency.code);
  const [fxRateText, setFxRateText] = useState<string>('');

  // Receipt photo state
  const [receiptBlob, setReceiptBlob] = useState<Blob | null>(null);
  const [receiptPreviewUrl, setReceiptPreviewUrl] = useState<string | null>(null);
  const [receiptRemoved, setReceiptRemoved] = useState(false);
  const [receiptLightboxOpen, setReceiptLightboxOpen] = useState(false);
  const [isCompressingReceipt, setIsCompressingReceipt] = useState(false);
  const [isScanningReceipt, setIsScanningReceipt] = useState(false);
  const [receiptScanMsg, setReceiptScanMsg] = useState<string | null>(null);

  const [dateTimeLocal, setDateTimeLocal] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [manualCategorySelected, setManualCategorySelected] = useState(false);
  const [autoSuggestedBadge, setAutoSuggestedBadge] = useState<string | null>(null);
  const [guardWarning, setGuardWarning] = useState<{
    message: string;
    keepOpenForNext: boolean;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const amountInputRef = useRef<HTMLInputElement>(null);
  const receiptInputRef = useRef<HTMLInputElement>(null);
  const initialReceiptBlobRef = useRef<Blob | null>(null);
  const scanAbortRef = useRef<AbortController | null>(null);

  const setPreviewFromBlob = useCallback((blob: Blob | null) => {
    setReceiptPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return blob ? URL.createObjectURL(blob) : null;
    });
  }, []);

  useEffect(() => {
    return () => {
      scanAbortRef.current?.abort();
      setReceiptPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    if (editingTransaction) {
      const hasFx =
        Boolean(editingTransaction.foreignCurrency) &&
        Boolean(editingTransaction.foreignAmount) &&
        Boolean(editingTransaction.exchangeRate) &&
        editingTransaction.foreignCurrency !== currency.code;

      setAmountText(
        hasFx
          ? String(editingTransaction.foreignAmount)
          : String(editingTransaction.amount),
      );
      setCategoryId(editingTransaction.categoryId ?? categories[0]?.id ?? '');
      setPaymentMethod(editingTransaction.paymentMethod ?? PAYMENT_METHODS[0]);
      setNote(editingTransaction.note ?? '');
      setActiveRecurringBillId(editingTransaction.recurringBillId);
      setDateTimeLocal(toLocalDateTimeInputValue(editingTransaction.timestamp));
      setShowDatePicker(true);

      setShowFxPicker(hasFx);
      setFxCurrencyCode(
        hasFx ? editingTransaction.foreignCurrency! : currency.code,
      );
      setFxRateText(hasFx ? String(editingTransaction.exchangeRate) : '');

      setReceiptBlob(null);
      setReceiptRemoved(false);
      setReceiptLightboxOpen(false);
      initialReceiptBlobRef.current = null;
      setPreviewFromBlob(null);

      if (editingTransaction.id !== undefined) {
        void getReceipt(editingTransaction.id).then((rec) => {
          if (cancelled || !rec) return;
          initialReceiptBlobRef.current = rec.blob;
          setReceiptBlob(rec.blob);
          setPreviewFromBlob(rec.blob);
        });
      }
    } else {
      setAmountText(initialAmount && initialAmount > 0 ? String(initialAmount) : '');
      setCategoryId(initialCategoryId || categories[0]?.id || '');
      setPaymentMethod(initialPaymentMethod || PAYMENT_METHODS[0]);
      setNote(initialNote || '');
      setActiveRecurringBillId(initialRecurringBillId || undefined);
      setDateTimeLocal(toLocalDateTimeInputValue(new Date().toISOString()));
      setShowDatePicker(mode === 'income');

      setShowFxPicker(false);
      setFxCurrencyCode(currency.code);
      setFxRateText('');

      setReceiptBlob(null);
      setReceiptRemoved(false);
      setReceiptLightboxOpen(false);
      initialReceiptBlobRef.current = null;
      setPreviewFromBlob(null);
    }

    setConfirmDelete(false);
    setConfirmDiscard(false);
    setManualCategorySelected(Boolean(editingTransaction || initialCategoryId));
    setAutoSuggestedBadge(null);
    setGuardWarning(null);
    setIsScanningReceipt(false);
    setReceiptScanMsg(null);
    setErrorMsg(null);
    setIsSaving(false);

    if (!editingTransaction) {
      const timer = setTimeout(() => {
        amountInputRef.current?.focus();
      }, 80);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    }
    return () => {
      cancelled = true;
    };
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
    currency.code,
    setPreviewFromBlob,
  ]);

  const isExpense = activeType === 'expense';
  const isSavingsDeposit = isExpense && categoryId === SAVINGS_CATEGORY_ID;
  const isSavingsWithdraw =
    !isExpense && paymentMethod === SAVINGS_WITHDRAW_METHOD;
  const allowFxConversion = !isSavingsDeposit && !isSavingsWithdraw;
  const isForeignActive = allowFxConversion && fxCurrencyCode !== currency.code;
  const inputCurrency = isForeignActive
    ? getCurrencyByCode(fxCurrencyCode)
    : currency;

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

  const initialEditHasFx =
    Boolean(editingTransaction?.foreignCurrency) &&
    Boolean(editingTransaction?.foreignAmount) &&
    Boolean(editingTransaction?.exchangeRate) &&
    editingTransaction?.foreignCurrency !== currency.code;
  const initialCategoryValue =
    initialCategoryId || categories[0]?.id || '';
  const initialPaymentValue = initialPaymentMethod || PAYMENT_METHODS[0];

  const isDirty = isEditing
    ? amountText.trim() !==
        String(
          initialEditHasFx
            ? editingTransaction?.foreignAmount
            : (editingTransaction?.amount ?? ''),
        ) ||
      note.trim() !== (editingTransaction?.note ?? '').trim() ||
      categoryId !== (editingTransaction?.categoryId ?? categories[0]?.id ?? '') ||
      paymentMethod !== (editingTransaction?.paymentMethod ?? PAYMENT_METHODS[0]) ||
      dateTimeLocal !==
        toLocalDateTimeInputValue(editingTransaction?.timestamp ?? '') ||
      fxCurrencyCode !==
        (initialEditHasFx ? editingTransaction!.foreignCurrency! : currency.code) ||
      fxRateText.trim() !==
        (initialEditHasFx ? String(editingTransaction?.exchangeRate ?? '') : '') ||
      activeRecurringBillId !== editingTransaction?.recurringBillId ||
      receiptRemoved ||
      (receiptBlob !== null && receiptBlob !== initialReceiptBlobRef.current)
    : amountText.trim() !==
        (initialAmount && initialAmount > 0 ? String(initialAmount) : '') ||
      note.trim() !== (initialNote ?? '').trim() ||
      categoryId !== initialCategoryValue ||
      paymentMethod !== initialPaymentValue ||
      fxCurrencyCode !== currency.code ||
      fxRateText.trim() !== '' ||
      activeRecurringBillId !== (initialRecurringBillId || undefined) ||
      receiptBlob !== null;

  const handleAttemptClose = useCallback(() => {
    if (receiptLightboxOpen) {
      setReceiptLightboxOpen(false);
      return;
    }
    if (isSaving) return;
    if (isDirty && !confirmDiscard) {
      setConfirmDiscard(true);
      return;
    }
    scanAbortRef.current?.abort();
    onClose();
  }, [receiptLightboxOpen, isSaving, isDirty, confirmDiscard, onClose]);

  useModalBehavior(isOpen, handleAttemptClose);

  if (!isOpen) return null;

  const hasPlusExpr = amountText.includes('+');
  const evaluatedInputAmount = evaluateAmountExpression(amountText);
  const parsedRate = parseNumericInput(fxRateText);
  const convertedPrimaryAmount =
    isForeignActive &&
    Number.isFinite(evaluatedInputAmount) &&
    Number.isFinite(parsedRate) &&
    parsedRate > 0
      ? Math.round(evaluatedInputAmount * parsedRate * 100) / 100
      : Number.NaN;

  const selectFxCurrency = (nextCode: string) => {
    setFxCurrencyCode(nextCode);
    if (nextCode === currency.code) {
      setFxRateText('');
    } else {
      const rateKey = `${nextCode}->${currency.code}`;
      const savedRate = exchangeRates[rateKey];
      setFxRateText(savedRate && savedRate > 0 ? String(savedRate) : '');
    }
    if (errorMsg) setErrorMsg(null);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = sanitizeLiveNumericInput(e.target.value, isExpense);
    setAmountText(cleaned);
    if (confirmDiscard) setConfirmDiscard(false);
    if (guardWarning) setGuardWarning(null);
    if (errorMsg) setErrorMsg(null);
  };

  const handleReceiptSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setIsCompressingReceipt(true);
    setErrorMsg(null);
    try {
      const compressed = await compressReceiptImage(file);
      setReceiptBlob(compressed);
      setReceiptRemoved(false);
      setReceiptScanMsg(null);
      setPreviewFromBlob(compressed);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر تحميل صورة الفاتورة',
      );
    } finally {
      setIsCompressingReceipt(false);
    }
  };

  const handleExtractReceiptWithGemini = async () => {
    if (!receiptBlob || isScanningReceipt) return;
    scanAbortRef.current?.abort();
    const controller = new AbortController();
    scanAbortRef.current = controller;
    setIsScanningReceipt(true);
    setErrorMsg(null);
    setReceiptScanMsg(null);
    try {
      const result = await extractReceiptWithGemini({
        blob: receiptBlob,
        categories,
        currencySymbol: currency.symbol,
        signal: controller.signal,
      });
      if (result.amount !== null) {
        setAmountText(String(result.amount));
      }
      if (result.note) {
        setNote(result.note);
      }
      if (result.categoryId && isExpense) {
        setCategoryId(result.categoryId);
        setManualCategorySelected(true);
        setAutoSuggestedBadge('مقروء من الفاتورة');
      }
      setReceiptScanMsg('تمت قراءة الفاتورة بنجاح — راجعي البيانات ثم احفظي ✓');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر قراءة الفاتورة',
      );
    } finally {
      setIsScanningReceipt(false);
    }
  };

  const saveEntry = async (keepOpenForNext: boolean, bypassGuard = false) => {
    const rawAmount = evaluateAmountExpression(amountText);
    if (!Number.isFinite(rawAmount) || rawAmount <= 0) {
      setErrorMsg('اكتبي مبلغ صحيح أكبر من صفر');
      amountInputRef.current?.focus();
      return;
    }

    let finalPrimaryAmount = rawAmount;
    let fxMeta:
      | { foreignAmount: number; foreignCurrency: string; exchangeRate: number }
      | undefined;

    if (isForeignActive) {
      if (!Number.isFinite(parsedRate) || parsedRate <= 0) {
        setErrorMsg(`اكتبي سعر صرف صحيح للـ ${inputCurrency.shortName}`);
        return;
      }
      finalPrimaryAmount = Math.round(rawAmount * parsedRate * 100) / 100;
      if (!Number.isFinite(finalPrimaryAmount) || finalPrimaryAmount <= 0) {
        setErrorMsg('المبلغ المحوّل غير صالح');
        return;
      }
      fxMeta = {
        foreignAmount: rawAmount,
        foreignCurrency: fxCurrencyCode,
        exchangeRate: Math.round(parsedRate * 10000) / 10000,
      };
    }

    if (isExpense && !categoryId) {
      setErrorMsg('اختاري بند المصروف أولاً');
      return;
    }

    if (!bypassGuard && isForeignActive && fxMeta) {
      const fxDrift = checkFxRateDrift({
        foreignCurrency: fxMeta.foreignCurrency,
        primaryCurrencyCode: currency.code,
        exchangeRate: fxMeta.exchangeRate,
        savedRates: exchangeRates,
      });
      if (fxDrift) {
        setGuardWarning({
          message: `سعر الصرف المدخل (${fxMeta.exchangeRate}) يختلف بنسبة ${fxDrift.diffPercent}% عن السعر المحفوظ سابقاً (${fxDrift.savedRate}) — هل السعر صحيح؟`,
          keepOpenForNext,
        });
        return;
      }
    }

    const isoTimestamp = fromLocalDateTimeInputValue(dateTimeLocal);

    if (!bypassGuard && isExpense && allExpenseTransactions.length > 0) {
      const catName =
        categories.find((c) => c.id === categoryId)?.name ?? 'هذا البند';
      const dup = checkDuplicateExpense({
        amount: finalPrimaryAmount,
        categoryId,
        note,
        timestampIso: isoTimestamp,
        recentTransactions: allExpenseTransactions,
        excludeTxId: editingTransaction?.id,
      });
      if (dup) {
        setGuardWarning({
          message: `سجّلتي ${formatEGP(finalPrimaryAmount, currency.symbol)} (${catName}) من ${dup.minutesAgo === 1 ? 'دقيقة' : `${dup.minutesAgo} دقائق`} — هل دي عملية جديدة؟`,
          keepOpenForNext,
        });
        return;
      }

      const anomaly = checkAmountAnomaly({
        amount: finalPrimaryAmount,
        categoryId,
        historicalTransactions: allExpenseTransactions,
        excludeTxId: editingTransaction?.id,
      });
      if (anomaly) {
        setGuardWarning({
          message: `المبلغ ده أكبر بـ ${anomaly.ratio} أضعاف المعتاد لبند «${catName}» (${formatEGP(anomaly.medianAmount, currency.symbol)}) — هل المبلغ صحيح بدون صفر زائد؟`,
          keepOpenForNext,
        });
        return;
      }
    }

    setGuardWarning(null);
    setIsSaving(true);
    setErrorMsg(null);

    try {

      if (isSavingsWithdraw) {
        const latestTxs = await db.transactions.toArray();
        const exactAvailable = computeSavingsBalanceAt(
          latestTxs,
          isoTimestamp,
          editingTransaction?.id,
        );
        if (finalPrimaryAmount > exactAvailable) {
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

      if (fxMeta) {
        const rateKey = `${fxMeta.foreignCurrency}->${currency.code}`;
        if (exchangeRates[rateKey] !== fxMeta.exchangeRate) {
          await setSetting(SETTINGS_KEYS.EXCHANGE_RATES, {
            ...exchangeRates,
            [rateKey]: fxMeta.exchangeRate,
          });
        }
        await setSetting(SETTINGS_KEYS.EXCHANGE_RATE_UPDATED_AT, {
          ...exchangeRateUpdatedAt,
          [rateKey]: new Date().toISOString(),
        });
      }

      if (isEditing && editingTransaction?.id !== undefined) {
        const txId = editingTransaction.id;
        const nextMonthKey = toMonthKeyFromIso(isoTimestamp);
        await updateTransaction(txId, {
          type: activeType,
          amount: finalPrimaryAmount,
          categoryId: isExpense ? categoryId : undefined,
          paymentMethod: !isExpense ? paymentMethod : undefined,
          recurringBillId: isExpense ? activeRecurringBillId : undefined,
          foreignAmount: fxMeta?.foreignAmount,
          foreignCurrency: fxMeta?.foreignCurrency,
          exchangeRate: fxMeta?.exchangeRate,
          note,
          timestamp: isoTimestamp,
        });

        if (receiptRemoved) {
          await deleteReceipt(txId);
        } else if (
          receiptBlob &&
          receiptBlob !== initialReceiptBlobRef.current
        ) {
          await saveReceipt(txId, receiptBlob);
        }

        onSuccess(
          nextMonthKey !== editingTransaction.monthKey
            ? `تم حفظ التعديلات ونقل العملية لشهر ${formatMonthArabic(nextMonthKey)} ✓`
            : 'تم حفظ التعديلات بنجاح ✓',
        );
        onClose();
        return;
      }

      const createdId = await addTransaction({
        type: activeType,
        amount: finalPrimaryAmount,
        categoryId: isExpense ? categoryId : undefined,
        paymentMethod: !isExpense ? paymentMethod : undefined,
        recurringBillId: isExpense ? activeRecurringBillId : undefined,
        foreignAmount: fxMeta?.foreignAmount,
        foreignCurrency: fxMeta?.foreignCurrency,
        exchangeRate: fxMeta?.exchangeRate,
        note,
        timestamp: isoTimestamp,
      });

      if (receiptBlob) {
        await saveReceipt(createdId, receiptBlob);
      }

      if (keepOpenForNext && isExpense) {
        onSuccess('تم حفظ المصروف — سجلي اللي بعده ✓');
        setAmountText('');
        setNote('');
        setActiveRecurringBillId(undefined);
        setReceiptBlob(null);
        setReceiptRemoved(false);
        setPreviewFromBlob(null);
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
      const savedReceipt =
        initialReceiptBlobRef.current ?? receiptBlob ?? undefined;
      await deleteTransaction(editingTransaction.id);
      if (onDeleted) {
        onDeleted(deletedCopy, savedReceipt);
      } else {
        onSuccess('تم حذف العملية بنجاح');
      }
      onClose();
    } catch {
      setErrorMsg('تعذر حذف العملية');
      setIsSaving(false);
    }
  };

  const quickFxCodes = [currency.code, 'SAR', 'USD'].filter(
    (code, index, arr) => arr.indexOf(code) === index,
  );
  const otherFxCurrencies = SUPPORTED_CURRENCIES.filter(
    (c) => !quickFxCodes.includes(c.code),
  );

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
                      : 'سجلي المبلغ بالعملة المحلية أو المحوّل من الريال/الدولار'}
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
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <label
                htmlFor="tx-amount"
                className="block text-xs font-bold text-slate-500"
              >
                {isExpense
                  ? `المبلغ المدفوع (${inputCurrency.symbol})`
                  : `المبلغ المستلم (${inputCurrency.symbol})`}
              </label>

              <div className="flex items-center gap-1.5">
                {allowFxConversion && (
                  <button
                    type="button"
                    onClick={() => setShowFxPicker((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold ring-1 active:scale-95 ${
                      isForeignActive || showFxPicker
                        ? 'bg-amber-50 text-amber-800 ring-amber-300'
                        : 'bg-white text-slate-600 ring-slate-200'
                    }`}
                  >
                    <Coins className="h-3 w-3" />
                    <span>{isForeignActive ? inputCurrency.code : 'عملة أخرى'}</span>
                  </button>
                )}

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
                {inputCurrency.symbol}
              </span>
            </div>

            {hasPlusExpr && (
              <div className="mt-2 flex items-center justify-between rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold ring-1 ring-teal-200/80">
                <span className="text-slate-500">حاسبة السوق السريعة:</span>
                {Number.isFinite(evaluatedInputAmount) ? (
                  <span className="tabular-nums-clean font-extrabold text-teal-800">
                    المجموع: {formatEGP(evaluatedInputAmount, inputCurrency.symbol)}
                  </span>
                ) : (
                  <span className="text-amber-700">أكملي الرقم بعد علامة +</span>
                )}
              </div>
            )}

            {/* Multi-Currency Converter Panel */}
            {allowFxConversion && showFxPicker && (
              <div className="mt-3 space-y-2 rounded-xl border border-amber-200 bg-amber-50/70 p-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {quickFxCodes.map((code) => {
                    const opt = getCurrencyByCode(code);
                    const active = fxCurrencyCode === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => selectFxCurrency(code)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
                          active
                            ? 'bg-amber-600 text-white'
                            : 'bg-white text-slate-700 ring-1 ring-slate-200'
                        }`}
                      >
                        {opt.shortName} ({opt.symbol})
                      </button>
                    );
                  })}

                  <select
                    value={
                      otherFxCurrencies.some((c) => c.code === fxCurrencyCode)
                        ? fxCurrencyCode
                        : ''
                    }
                    onChange={(e) => {
                      if (e.target.value) selectFxCurrency(e.target.value);
                    }}
                    aria-label="اختيار عملة أخرى"
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 focus:outline-none"
                  >
                    <option value="">أخرى...</option>
                    {otherFxCurrencies.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                {isForeignActive && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <span>1 {inputCurrency.symbol} =</span>
                      <input
                        type="text"
                        inputMode="decimal"
                        maxLength={12}
                        value={fxRateText}
                        onChange={(e) =>
                          setFxRateText(sanitizeLiveNumericInput(e.target.value))
                        }
                        placeholder={inputCurrency.ratePlaceholder}
                        className="tabular-nums-clean w-24 rounded-lg border border-amber-300 bg-white px-2 py-1 text-center text-xs font-extrabold text-slate-900 focus:border-amber-600 focus:outline-none"
                      />
                      <span>{currency.symbol}</span>
                    </div>

                    {Number.isFinite(convertedPrimaryAmount) && (
                      <span className="tabular-nums-clean rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-emerald-800 ring-1 ring-emerald-200">
                        يساوي: {formatEGP(convertedPrimaryAmount, currency.symbol)}
                      </span>
                    )}
                  </div>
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
              {(isExpense
                ? inputCurrency.expensePresets
                : inputCurrency.incomePresets
              ).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmountText((prev) =>
                      prev.endsWith('+') ? `${prev}${preset}` : String(preset),
                    );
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
              ))}
            </div>
          )}

          {/* Expense Category Grid OR Income Payment Method Chips */}
          {isExpense ? (
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="block text-xs font-bold text-slate-600">
                  بند المصروف
                </label>
                <div className="flex items-center gap-1.5">
                  {autoSuggestedBadge && (
                    <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-extrabold text-teal-800 ring-1 ring-teal-200/80">
                      ليه؟ {autoSuggestedBadge}
                    </span>
                  )}
                  {!isEditing &&
                    manualCategorySelected &&
                    !isSavingsDeposit &&
                    note.trim().length >= 2 &&
                    !classificationRules.some(
                      (r) => r.keyword.toLowerCase() === note.trim().toLowerCase(),
                    ) && (
                      <button
                        type="button"
                        onClick={() => {
                          const kw = note.trim();
                          const nextRule: UserClassificationRule = {
                            id: `rule_${Date.now()}`,
                            keyword: kw,
                            categoryId,
                          };
                          void setSetting(SETTINGS_KEYS.CLASSIFICATION_RULES, [
                            ...classificationRules,
                            nextRule,
                          ]);
                          setAutoSuggestedBadge(`تم تثبيت قاعدة «${kw}»`);
                        }}
                        className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-teal-800 hover:bg-teal-50 ring-1 ring-slate-200"
                      >
                        + ثبّتي كقاعدة
                      </button>
                    )}
                </div>
              </div>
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
                        setManualCategorySelected(true);
                        setAutoSuggestedBadge(null);
                        if (guardWarning) setGuardWarning(null);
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

              {/* Optional Recurring Bill Link */}
              {!isSavingsDeposit &&
                recurringBills.filter(
                  (b) => b.categoryId === categoryId || b.id === activeRecurringBillId,
                ).length > 0 && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl bg-amber-50/60 px-3 py-2 ring-1 ring-amber-200/70">
                    <label
                      htmlFor="tx-recurring-bill"
                      className="shrink-0 text-[11px] font-bold text-amber-900"
                    >
                      ربط بالتزام شهري:
                    </label>
                    <select
                      id="tx-recurring-bill"
                      value={activeRecurringBillId ?? ''}
                      onChange={(e) => {
                        const nextBillId = e.target.value || undefined;
                        setActiveRecurringBillId(nextBillId);
                        if (nextBillId && !note.trim()) {
                          const matchedBill = recurringBills.find(
                            (b) => b.id === nextBillId,
                          );
                          if (matchedBill) setNote(matchedBill.name);
                        }
                      }}
                      className="min-w-0 flex-1 rounded-xl border border-amber-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:border-amber-600 focus:outline-none"
                    >
                      <option value="">بدون ربط (مصروف عادي)</option>
                      {recurringBills
                        .filter(
                          (b) =>
                            b.categoryId === categoryId ||
                            b.id === activeRecurringBillId,
                        )
                        .map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                    </select>
                  </div>
                )}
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
                const nextNote = e.target.value;
                setNote(nextNote);
                if (confirmDiscard) setConfirmDiscard(false);
                if (guardWarning) setGuardWarning(null);
                if (
                  !isEditing &&
                  isExpense &&
                  !manualCategorySelected &&
                  classifier
                ) {
                  const pred = classifier.predict(nextNote);
                  if (pred) {
                    setCategoryId(pred.categoryId);
                    setAutoSuggestedBadge(pred.reason);
                  } else {
                    setAutoSuggestedBadge(null);
                  }
                }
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
                          setManualCategorySelected(true);
                          setAutoSuggestedBadge(null);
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

          {/* Receipt Photo Attachment */}
          <div className="rounded-2xl bg-slate-50/80 p-3 ring-1 ring-slate-200/70">
            <input
              ref={receiptInputRef}
              type="file"
              accept="image/*"
              onChange={handleReceiptSelected}
              className="hidden"
            />
            {receiptPreviewUrl ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setReceiptLightboxOpen(true)}
                    className="flex min-w-0 items-center gap-2.5 text-right"
                  >
                    <img
                      src={receiptPreviewUrl}
                      alt="صورة الفاتورة"
                      className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-slate-300"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-teal-800">
                        صورة الفاتورة مرفقة
                      </p>
                      <p className="text-[11px] font-medium text-slate-500">
                        اضغطي لعرض الصورة كاملة
                      </p>
                    </div>
                  </button>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => receiptInputRef.current?.click()}
                      className="rounded-xl bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200"
                    >
                      تغيير
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReceiptBlob(null);
                        setReceiptRemoved(true);
                        setReceiptScanMsg(null);
                        setPreviewFromBlob(null);
                      }}
                      aria-label="حذف صورة الفاتورة"
                      className="rounded-xl bg-rose-50 p-1.5 text-rose-600 ring-1 ring-rose-200"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {isExpense && hasGeminiApiKey() && (
                  <button
                    type="button"
                    disabled={isScanningReceipt}
                    onClick={() => void handleExtractReceiptWithGemini()}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-extrabold text-indigo-800 ring-1 ring-indigo-200 hover:bg-indigo-100 active:scale-[0.99] disabled:opacity-60"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {isScanningReceipt
                        ? 'جارٍ قراءة الفاتورة...'
                        : 'استخراج المبلغ والبند من الصورة'}
                    </span>
                  </button>
                )}

                {receiptScanMsg && (
                  <p className="rounded-xl bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                    {receiptScanMsg}
                  </p>
                )}
              </div>
            ) : (
              <button
                type="button"
                disabled={isCompressingReceipt}
                onClick={() => receiptInputRef.current?.click()}
                className="flex w-full items-center justify-between gap-2 text-xs font-bold text-slate-600"
              >
                <span className="flex items-center gap-1.5">
                  <Camera className="h-4 w-4 text-teal-700" />
                  <span>
                    {isCompressingReceipt
                      ? 'جارٍ ضغط الصورة...'
                      : 'إرفاق صورة فاتورة (اختياري)'}
                  </span>
                </span>
                <span className="text-teal-700">اختيار صورة</span>
              </button>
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

          {/* Duplicate / Typo Guard Confirmation Banner */}
          {guardWarning && (
            <div className="space-y-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3.5">
              <p className="text-xs leading-relaxed font-extrabold text-amber-950">
                {guardWarning.message}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => void saveEntry(guardWarning.keepOpenForNext, true)}
                  className="flex-1 rounded-xl bg-amber-600 py-2.5 text-xs font-extrabold text-white active:scale-95"
                >
                  نعم، حفظ العملية
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGuardWarning(null);
                    amountInputRef.current?.focus();
                  }}
                  className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200 active:scale-95"
                >
                  مراجعة
                </button>
              </div>
            </div>
          )}

          {/* Primary Save Button */}
          <button
            type="submit"
            disabled={isSaving || isCompressingReceipt}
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
              disabled={isSaving || isCompressingReceipt}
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

      {/* Fullscreen Receipt Lightbox */}
      {receiptLightboxOpen && receiptPreviewUrl && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/85 p-4"
          onClick={(e) => {
            e.stopPropagation();
            setReceiptLightboxOpen(false);
          }}
        >
          <button
            type="button"
            aria-label="إغلاق الصورة"
            onClick={() => setReceiptLightboxOpen(false)}
            className="absolute top-5 left-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={receiptPreviewUrl}
            alt="صورة الفاتورة كاملة"
            className="max-h-[88dvh] max-w-full rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
