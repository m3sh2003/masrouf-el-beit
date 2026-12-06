import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Info,
  Mic,
  MicOff,
  Sparkles,
  Trash2,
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
  addTransaction,
  db,
  SETTINGS_KEYS,
  setSetting,
  type RecurringBill,
} from '../db/database';
import { useModalBehavior } from '../hooks/useModalBehavior';
import type { ExpenseClassifier } from '../utils/classifier';
import {
  parseEgyptianExpenseText,
  type ParsedExpenseItem,
} from '../utils/egyptianParser';
import type { PredictedShoppingItem } from '../utils/insights';
import {
  formatEGP,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../utils/format';
import {
  getSpeechEnvironment,
  startArabicSpeechRecognition,
  stopArabicSpeechRecognition,
} from '../utils/speech';

const OFFLINE_HINT_DISMISSED_KEY = 'masrouf_offline_voice_hint_dismissed';

interface QuickVoiceModalProps {
  isOpen: boolean;
  categories: ExpenseCategory[];
  recurringBills?: RecurringBill[];
  classifier?: ExpenseClassifier;
  predictedShopping?: { items: PredictedShoppingItem[]; estimatedTotal: number };
  currencyCode?: string;
  currencySymbol: string;
  exchangeRates?: Record<string, number>;
  exchangeRateUpdatedAt?: Record<string, string>;
  onClose: () => void;
  onSuccess: (msg: string) => void;
}

export function QuickVoiceModal({
  isOpen,
  categories,
  recurringBills = [],
  classifier,
  predictedShopping,
  currencyCode = 'EGP',
  currencySymbol,
  exchangeRates = {},
  exchangeRateUpdatedAt = {},
  onClose,
  onSuccess,
}: QuickVoiceModalProps) {
  const [rawText, setRawText] = useState('');
  const [items, setItems] = useState<ParsedExpenseItem[]>([]);
  const [amountDrafts, setAmountDrafts] = useState<Record<string, string>>({});
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [showOfflineHint, setShowOfflineHint] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OFFLINE_HINT_DISMISSED_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [isSaving, setIsSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const selectableCategories = useMemo(
    () => categories.filter((c) => c.id !== SAVINGS_CATEGORY_ID),
    [categories],
  );

  const forceClose = () => {
    if (isListening) {
      void stopArabicSpeechRecognition();
      setIsListening(false);
    }
    setConfirmDiscard(false);
    onClose();
  };

  const handleAttemptClose = () => {
    if (isSaving) return;
    if ((rawText.trim().length > 0 || items.length > 0) && !confirmDiscard) {
      setConfirmDiscard(true);
      return;
    }
    forceClose();
  };

  useModalBehavior(isOpen, handleAttemptClose);

  useEffect(() => {
    if (!isOpen) return;
    setRawText('');
    setItems([]);
    setAmountDrafts({});
    setIsListening(false);
    setSpeechError(null);
    setConfirmDiscard(false);
    setIsSaving(false);
    const t = window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 80);
    return () => {
      window.clearTimeout(t);
      void stopArabicSpeechRecognition();
    };
  }, [isOpen]);

  const handleTextUpdate = (nextText: string) => {
    setRawText(nextText);
    setSpeechError(null);
    if (confirmDiscard) setConfirmDiscard(false);
    const parsed = parseEgyptianExpenseText({
      rawText: nextText,
      categories: selectableCategories,
      classifier,
      recurringBills,
    });
    setItems(parsed);
    setAmountDrafts({});
  };

  const dismissOfflineHint = () => {
    setShowOfflineHint(false);
    try {
      localStorage.setItem(OFFLINE_HINT_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const toggleMic = async () => {
    if (isListening) {
      await stopArabicSpeechRecognition();
      setIsListening(false);
      return;
    }

    setSpeechError(null);
    setIsListening(true);
    const baseText = rawText.trim();

    const started = await startArabicSpeechRecognition({
      onTranscript: (spoken) => {
        const combined = baseText ? `${baseText} و${spoken}` : spoken;
        handleTextUpdate(combined);
      },
      onError: (msg, needsOfflineHint) => {
        setSpeechError(msg);
        if (needsOfflineHint) {
          setShowOfflineHint(true);
        }
        setIsListening(false);
      },
      onEnded: () => {
        setIsListening(false);
      },
    });

    if (!started) {
      setIsListening(false);
    }
  };

  const updateItem = (
    id: string,
    patch: Partial<
      Pick<ParsedExpenseItem, 'note' | 'amount' | 'categoryId' | 'paymentMethod'>
    >,
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const validItems = items.filter(
    (item) =>
      Number.isFinite(item.amount) &&
      item.amount > 0 &&
      (item.type === 'income' || Boolean(item.categoryId)),
  );
  const totalAmount = validItems.reduce((sum, item) => sum + item.amount, 0);

  const handleSaveAll = async () => {
    if (validItems.length === 0 || isSaving) return;
    setIsSaving(true);
    try {
      const defaultNowIso = new Date().toISOString();
      const nextRates = { ...exchangeRates };
      const nextUpdatedAt = { ...exchangeRateUpdatedAt };
      let fxChanged = false;

      await db.transaction('rw', db.transactions, db.settings, async () => {
        for (const item of validItems) {
          await addTransaction({
            type: item.type,
            amount: item.amount,
            categoryId: item.type === 'expense' ? item.categoryId : undefined,
            paymentMethod:
              item.type === 'income'
                ? (item.paymentMethod ?? PAYMENT_METHODS[0])
                : undefined,
            recurringBillId:
              item.type === 'expense' ? item.recurringBillId : undefined,
            foreignAmount: item.foreignAmount,
            foreignCurrency: item.foreignCurrency,
            exchangeRate: item.exchangeRate,
            note: item.note.trim() || (item.type === 'income' ? 'استلام رصيد' : 'مصروف'),
            timestamp: item.timestampIso ?? defaultNowIso,
          });

          if (
            item.foreignCurrency &&
            item.foreignCurrency !== currencyCode &&
            item.exchangeRate &&
            item.exchangeRate > 0
          ) {
            const rk = `${item.foreignCurrency}->${currencyCode}`;
            nextRates[rk] = item.exchangeRate;
            nextUpdatedAt[rk] = defaultNowIso;
            fxChanged = true;
          }
        }

        if (fxChanged) {
          await setSetting(SETTINGS_KEYS.EXCHANGE_RATES, nextRates);
          await setSetting(SETTINGS_KEYS.EXCHANGE_RATE_UPDATED_AT, nextUpdatedAt);
        }
      });
      onSuccess(
        validItems.length === 1
          ? 'تم تسجيل العملية بنجاح ✓'
          : `تم تسجيل ${validItems.length} عمليات دفعة واحدة ✓`,
      );
      forceClose();
    } catch {
      setSpeechError('تعذر حفظ العمليات — حاولي مرة أخرى');
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  const speechEnv = getSpeechEnvironment();

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="إدخال سريع بالصوت أو الكتابة"
      onClick={handleAttemptClose}
    >
      <div
        className="animate-sheet-up safe-bottom max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        {confirmDiscard && (
          <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-3">
            <span className="text-xs font-bold text-amber-900">
              يوجد مصاريف لم تُحفظ — إغلاق بدون حفظ؟
            </span>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={forceClose}
                className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-extrabold text-white"
              >
                إغلاق
              </button>
              <button
                type="button"
                onClick={() => setConfirmDiscard(false)}
                className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200"
              >
                رجوع
              </button>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                إدخال سريع بالمصري (صوت أو كتابة)
              </h3>
              <p className="text-[11px] text-slate-500">
                اكتبي أو قولي كذا طلب في جملة واحدة وهيتفصّلوا تلقائياً
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {!showOfflineHint && (
              <button
                type="button"
                onClick={() => setShowOfflineHint(true)}
                aria-label="معلومة الصوت بدون إنترنت"
                title="تعليمات الصوت بدون إنترنت"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-700 ring-1 ring-amber-200"
              >
                <Info className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleAttemptClose}
              aria-label="إغلاق"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Offline Arabic Language Pack Guidance Banner */}
        {showOfflineHint && (
          <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50/85 p-3 text-xs text-amber-950">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-extrabold">
                    تنبيه لتشغيل الصوت بدون إنترنت (أوفلاين):
                  </p>
                  <p className="mt-0.5 leading-relaxed font-medium text-amber-900">
                    لتسجيل صوتك بالعامية المصرية حتى بدون نت، تأكدي من تنزيل{' '}
                    <strong>العربية (مصر)</strong> في{' '}
                    <strong>إعدادات الهاتف ← اللغات ← التعرف على الكلام على الجهاز</strong>{' '}
                    (خدمات الكلام من Google)؛ كما يمكنك دائماً استخدام ميكروفون لوحة مفاتيح الهاتف مباشرة داخل مربع النص.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={dismissOfflineHint}
                className="shrink-0 rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-amber-800 ring-1 ring-amber-200"
              >
                فهمت
              </button>
            </div>
          </div>
        )}

        {/* Voice Button + Smart Input Textarea */}
        <div className="mt-3.5 space-y-2.5">
          <div className="relative rounded-2xl border-2 border-teal-600/25 bg-teal-50/20 p-3 focus-within:border-teal-600">
            <textarea
              ref={textareaRef}
              rows={3}
              value={rawText}
              onChange={(e) => handleTextUpdate(e.target.value)}
              placeholder="مثال: جبت فرخة بـ 220 وطماطم وخيار بـ 55 وتوك توك بـ 20"
              className="w-full resize-none bg-transparent text-sm leading-relaxed font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />

            <div className="mt-2 flex items-center justify-between gap-2 border-t border-teal-900/10 pt-2">
              <button
                type="button"
                onClick={() => void toggleMic()}
                disabled={speechEnv === 'unsupported'}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all active:scale-95 disabled:opacity-50 ${
                  isListening
                    ? 'animate-pulse bg-rose-600 text-white shadow-sm'
                    : 'bg-[#0F766E] text-white shadow-xs hover:bg-teal-800'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="h-4 w-4" />
                    <span>جارٍ الاستماع... اضغطي للإيقاف</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" />
                    <span>
                      {speechEnv === 'unsupported'
                        ? 'الميكروفون غير متاح هنا'
                        : 'تسجيل بالصوت (مصري)'}
                    </span>
                  </>
                )}
              </button>

              {rawText && (
                <button
                  type="button"
                  onClick={() => handleTextUpdate('')}
                  className="rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-slate-500 hover:bg-slate-100"
                >
                  مسح النص
                </button>
              )}
            </div>
          </div>

          {speechError && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 ring-1 ring-rose-200">
              {speechError}
            </p>
          )}
        </div>

        {/* Parsed Items Review List */}
        {items.length > 0 ? (
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-700">
                العمليات المستخرجة ({validItems.length})
              </span>
              <span className="tabular-nums-clean text-xs font-extrabold text-teal-800">
                الإجمالي: {formatEGP(totalAmount, currencySymbol)}
              </span>
            </div>

            <div className="max-h-60 space-y-2 overflow-y-auto pl-0.5">
              {items.map((item) => {
                const cat =
                  selectableCategories.find((c) => c.id === item.categoryId) ??
                  selectableCategories[0];
                const Icon = getCategoryIcon(cat?.icon);
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-50 p-2.5 ring-1 ring-slate-200/80"
                  >
                    <div className="flex items-center gap-2">
                      {cat && (
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: cat.softBg,
                            color: cat.textColor,
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                      )}

                      <input
                        type="text"
                        value={item.note}
                        onChange={(e) =>
                          updateItem(item.id, { note: e.target.value })
                        }
                        aria-label="اسم المصروف"
                        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                      />

                      <div className="flex w-24 shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1.5">
                        <input
                          type="text"
                          inputMode="decimal"
                          value={
                            amountDrafts[item.id] ??
                            (item.amount > 0 ? String(item.amount) : '')
                          }
                          onChange={(e) => {
                            const cleaned = sanitizeLiveNumericInput(e.target.value);
                            setAmountDrafts((prev) => ({
                              ...prev,
                              [item.id]: cleaned,
                            }));
                            const num = parseNumericInput(cleaned);
                            updateItem(item.id, {
                              amount: Number.isFinite(num) ? num : 0,
                            });
                          }}
                          aria-label="المبلغ"
                          className="tabular-nums-clean w-full bg-transparent text-left text-xs font-extrabold text-slate-900 focus:outline-none"
                        />
                        <span className="text-[10px] font-bold text-slate-400">
                          {currencySymbol}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="حذف العنصر"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      {item.type === 'income' ? (
                        <>
                          <select
                            value={item.paymentMethod ?? PAYMENT_METHODS[0]}
                            onChange={(e) =>
                              updateItem(item.id, { paymentMethod: e.target.value })
                            }
                            aria-label="طريقة الاستلام"
                            className="w-full rounded-xl border border-emerald-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 focus:border-emerald-600 focus:outline-none"
                          >
                            {PAYMENT_METHODS.filter(
                              (m) => m !== SAVINGS_WITHDRAW_METHOD,
                            ).map((m) => (
                              <option key={m} value={m}>
                                {m}
                              </option>
                            ))}
                          </select>
                          <span className="shrink-0 rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-extrabold text-emerald-800 ring-1 ring-emerald-200">
                            استلام رصيد
                          </span>
                        </>
                      ) : (
                        <>
                          <select
                            value={item.categoryId}
                            onChange={(e) =>
                              updateItem(item.id, { categoryId: e.target.value })
                            }
                            aria-label="اختيار البند"
                            className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 focus:border-teal-600 focus:outline-none"
                          >
                            {selectableCategories.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>

                          {item.predictionReason && (
                            <span className="shrink-0 rounded-lg bg-teal-50 px-2 py-1 text-[10px] font-bold text-teal-800">
                              {item.predictionReason}
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    {(item.dateLabel || item.foreignCurrency || item.matchedBillName) && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {item.dateLabel && (
                          <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200">
                            تاريخ: {item.dateLabel}
                          </span>
                        )}
                        {item.foreignCurrency && item.foreignAmount && item.exchangeRate && (
                          <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-800 ring-1 ring-blue-200">
                            {item.foreignAmount} {item.foreignCurrency} × {item.exchangeRate}
                          </span>
                        )}
                        {item.matchedBillName && (
                          <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                            التزام: {item.matchedBillName}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-2.5">
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-4 text-center text-xs text-slate-500">
              اكتبي أو اتكلمي بالجملة وهتظهرلك هنا قائمة العمليات جاهزة للحفظ بضغطة واحدة
            </div>

            {predictedShopping && predictedShopping.items.length > 0 && (
              <div className="rounded-2xl border border-teal-200/80 bg-teal-50/50 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-teal-900">
                    قائمة السوق المعتادة ({predictedShopping.items.length} طلبات •{' '}
                    <span className="tabular-nums-clean">
                      ~{formatEGP(predictedShopping.estimatedTotal, currencySymbol)}
                    </span>
                    )
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const base = Date.now();
                      setItems(
                        predictedShopping.items.map((it, i) => ({
                          id: `shop_${i}_${base}`,
                          type: 'expense',
                          note: it.note,
                          amount: it.estimatedAmount,
                          categoryId: it.categoryId,
                          predictionSource: 'history',
                          predictionReason: `تكررت ${it.frequency}×`,
                        })),
                      );
                    }}
                    className="shrink-0 rounded-xl bg-teal-700 px-2.5 py-1 text-[11px] font-extrabold text-white active:scale-95"
                  >
                    تعبئة القائمة
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Save All CTA */}
        <button
          type="button"
          disabled={validItems.length === 0 || isSaving}
          onClick={() => void handleSaveAll()}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F766E] py-3.5 text-sm font-extrabold text-white shadow-md shadow-teal-900/15 transition-all hover:bg-teal-800 active:scale-[0.98] disabled:opacity-50"
        >
          <Check className="h-5 w-5" />
          <span>
            {validItems.length > 0
              ? `حفظ الكل (${validItems.length} ${validItems.length === 1 ? 'عملية' : 'عمليات'})`
              : 'اكتبي مصروفاً أولاً'}
          </span>
        </button>
      </div>
    </div>
  );
}
