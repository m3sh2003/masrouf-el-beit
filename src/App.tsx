import { Capacitor } from '@capacitor/core';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Download,
  Mic,
  Plus,
  Settings,
  Share2,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react';
import { AnalyticsCard } from './components/AnalyticsCard';
import { ExportShareModal } from './components/ExportShareModal';
import { HeroSummary } from './components/HeroSummary';
import { InstallGuideModal } from './components/InstallGuideModal';
import { LedgerList } from './components/LedgerList';
import { QuickVoiceModal } from './components/QuickVoiceModal';
import { RecurringBillsCard } from './components/RecurringBillsCard';
import { SavingsCard } from './components/SavingsCard';
import { SettingsModal } from './components/SettingsModal';
import { SmartInsightsStrip } from './components/SmartInsightsStrip';
import {
  TransactionModal,
  type QuickNoteSuggestion,
} from './components/TransactionModal';
import {
  APP_COPYRIGHT,
  APP_VERSION,
} from './constants/appInfo';
import {
  DEFAULT_CATEGORIES,
  SAVINGS_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from './constants/categories';
import {
  DEFAULT_CURRENCY_CODE,
  getCurrencyByCode,
} from './constants/currencies';
import {
  addTransaction,
  db,
  DEFAULT_RECURRING_BILLS,
  exportBackupJson,
  markBackupCompleted,
  saveReceipt,
  setSetting,
  SETTINGS_KEYS,
  type RecurringBill,
  type SavingsGoal,
  type Transaction,
  type TransactionType,
  type UserClassificationRule,
} from './db/database';
import { usePwaInstall } from './hooks/usePwaInstall';
import { syncDailyReminderNotification } from './utils/notifications';
import { shareOrDownloadFile } from './utils/shareFile';
import {
  formatMonthArabic,
  getCurrentMonthKey,
  shiftMonthKey,
} from './utils/format';
import {
  computeEndOfMonthForecast,
  computeMonthSummary,
  computePrevMonthSpentForPeriod,
  computeSafeToSpend,
  computeSavingsStats,
  estimateRemainingBills,
} from './utils/summary';
import { buildExpenseClassifier } from './utils/classifier';
import {
  computeBillDuePredictions,
  computeGoalEta,
  computeHistoricalVariableDailyRate,
  computeMonthCloseChecklist,
  computePredictedShoppingList,
  computeSixMonthTrend,
  computeSmartInsights,
  type InsightAction,
} from './utils/insights';

const STARTER_EXPENSE_NOTES: QuickNoteSuggestion[] = [
  { note: 'عيش', categoryId: 'bakery' },
  { note: 'لبن وزبادي', categoryId: 'groceries' },
  { note: 'توك توك', categoryId: 'transport' },
  { note: 'خضار من السوق', categoryId: 'veg_fruit' },
];

const STARTER_INCOME_NOTES: QuickNoteSuggestion[] = [
  { note: 'مصروف الأسبوع', paymentMethod: 'كاش (نقدي)' },
  { note: 'تحويل إنستاباي', paymentMethod: 'إنستاباي (InstaPay)' },
];

declare global {
  interface Window {
    __MASROUF_QUICK_ACTION__?: TransactionType;
  }
}

export default function App() {
  const [monthKey, setMonthKey] = useState<string>(() => getCurrentMonthKey());
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const [txModalOpen, setTxModalOpen] = useState(false);
  const [txModalMode, setTxModalMode] = useState<TransactionType>('expense');
  const [txInitialCategoryId, setTxInitialCategoryId] = useState<string | null>(null);
  const [txInitialPaymentMethod, setTxInitialPaymentMethod] = useState<string | null>(null);
  const [txInitialNote, setTxInitialNote] = useState<string | null>(null);
  const [txInitialAmount, setTxInitialAmount] = useState<number | null>(null);
  const [txInitialRecurringBillId, setTxInitialRecurringBillId] = useState<string | null>(null);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [showFloatingAdd, setShowFloatingAdd] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [undoDeletedData, setUndoDeletedData] = useState<{
    tx: Transaction;
    receiptBlob?: Blob;
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const reminderSyncedRef = useRef(false);

  const { isInstalled, canPromptNatively, triggerInstall } = usePwaInstall();

  const showToast = useCallback(
    (msg: string, undoData: { tx: Transaction; receiptBlob?: Blob } | null = null) => {
      setToastMessage(msg);
      setUndoDeletedData(undoData);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToastMessage(null);
        setUndoDeletedData(null);
      }, undoData ? 5000 : 2600);
    },
    [],
  );

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingAdd(window.scrollY > 280);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setSelectedCategoryId(null);
  }, [monthKey]);

  const openNewModal = useCallback(
    (
      mode: TransactionType,
      opts?: {
        categoryId?: string;
        paymentMethod?: string;
        note?: string;
        amount?: number;
        recurringBillId?: string;
      },
    ) => {
      setEditingTx(null);
      setTxModalMode(mode);
      setTxInitialCategoryId(opts?.categoryId ?? null);
      setTxInitialPaymentMethod(opts?.paymentMethod ?? null);
      setTxInitialNote(opts?.note ?? null);
      setTxInitialAmount(opts?.amount ?? null);
      setTxInitialRecurringBillId(opts?.recurringBillId ?? null);
      setSettingsOpen(false);
      setExportModalOpen(false);
      setInstallGuideOpen(false);
      setVoiceModalOpen(false);
      setTxModalOpen(true);
    },
    [],
  );

  // Listen for Android App Shortcuts (cold launch + warm resume)
  useEffect(() => {
    const handleQuickAction = (type?: TransactionType) => {
      if (type === 'expense' || type === 'income') {
        window.__MASROUF_QUICK_ACTION__ = undefined;
        openNewModal(type);
      }
    };

    if (window.__MASROUF_QUICK_ACTION__) {
      handleQuickAction(window.__MASROUF_QUICK_ACTION__);
    }

    const onEvent = (e: Event) => {
      const detail = (e as CustomEvent<TransactionType>).detail;
      handleQuickAction(detail);
    };
    window.addEventListener('masroufQuickAction', onEvent);
    return () => window.removeEventListener('masroufQuickAction', onEvent);
  }, [openNewModal]);

  // Live database queries
  const allTransactions =
    useLiveQuery(() => db.transactions.toArray(), []) ?? [];

  const monthTransactions =
    useLiveQuery(
      () => db.transactions.where('monthKey').equals(monthKey).toArray(),
      [monthKey],
    ) ?? [];

  const receiptKeys =
    useLiveQuery(() => db.receipts.toCollection().primaryKeys(), []) ?? [];
  const receiptTxIds = useMemo(() => new Set(receiptKeys), [receiptKeys]);

  const currentRealMonth = getCurrentMonthKey();
  const prevMonthKey = useMemo(() => shiftMonthKey(monthKey, -1), [monthKey]);
  const prevMonthSpent =
    useLiveQuery(async () => {
      const prevTxs = await db.transactions
        .where('monthKey')
        .equals(prevMonthKey)
        .toArray();
      const maxDay =
        monthKey === currentRealMonth ? new Date().getDate() : undefined;
      return computePrevMonthSpentForPeriod(prevTxs, maxDay);
    }, [prevMonthKey, monthKey, currentRealMonth]) ?? 0;

  const rawSettingsQuery = useLiveQuery(() => db.settings.toArray(), []);
  const allSettings = rawSettingsQuery ?? [];
  const settingsMap = useMemo(() => {
    const m = new Map<string, unknown>();
    for (const s of allSettings) m.set(s.key, s.value);
    return m;
  }, [allSettings]);

  const carryOverEnabled = Boolean(settingsMap.get(SETTINGS_KEYS.CARRY_OVER_ENABLED));
  const privacyMode = Boolean(settingsMap.get(SETTINGS_KEYS.PRIVACY_MODE));
  const dailyReminderEnabled = Boolean(
    settingsMap.get(SETTINGS_KEYS.DAILY_REMINDER_ENABLED),
  );
  const reminderHour =
    typeof settingsMap.get(SETTINGS_KEYS.REMINDER_HOUR) === 'number'
      ? (settingsMap.get(SETTINGS_KEYS.REMINDER_HOUR) as number)
      : 21;

  useEffect(() => {
    if (rawSettingsQuery === undefined || reminderSyncedRef.current) return;
    reminderSyncedRef.current = true;
    if (Capacitor.isNativePlatform() && dailyReminderEnabled) {
      void syncDailyReminderNotification(true, reminderHour);
    }
  }, [rawSettingsQuery, dailyReminderEnabled, reminderHour]);

  const currencyCode =
    (settingsMap.get(SETTINGS_KEYS.CURRENCY) as string | undefined) ??
    DEFAULT_CURRENCY_CODE;
  const activeCurrency = useMemo(
    () => getCurrencyByCode(currencyCode),
    [currencyCode],
  );
  const categoryBudgets =
    (settingsMap.get(SETTINGS_KEYS.CATEGORY_BUDGETS) as
      | Record<string, number>
      | undefined) ?? {};
  const exchangeRates =
    (settingsMap.get(SETTINGS_KEYS.EXCHANGE_RATES) as
      | Record<string, number>
      | undefined) ?? {};
  const exchangeRateUpdatedAt =
    (settingsMap.get(SETTINGS_KEYS.EXCHANGE_RATE_UPDATED_AT) as
      | Record<string, string>
      | undefined) ?? {};
  const classificationRules: UserClassificationRule[] = useMemo(() => {
    const raw = settingsMap.get(SETTINGS_KEYS.CLASSIFICATION_RULES);
    return Array.isArray(raw) ? (raw as UserClassificationRule[]) : [];
  }, [settingsMap]);
  const savingsGoal =
    (settingsMap.get(SETTINGS_KEYS.SAVINGS_GOAL) as SavingsGoal | null | undefined) ??
    null;
  const lastBackupAt =
    (settingsMap.get(SETTINGS_KEYS.LAST_BACKUP_AT) as string | undefined) ?? null;
  const backupDismissedMonth =
    (settingsMap.get(SETTINGS_KEYS.BACKUP_DISMISSED_MONTH) as string | undefined) ??
    null;

  const recurringBills: RecurringBill[] = useMemo(() => {
    const raw = settingsMap.get(SETTINGS_KEYS.RECURRING_BILLS);
    if (Array.isArray(raw)) return raw as RecurringBill[];
    return DEFAULT_RECURRING_BILLS;
  }, [settingsMap]);

  const categories: ExpenseCategory[] = useMemo(() => {
    const raw = settingsMap.get(SETTINGS_KEYS.CATEGORIES);
    if (Array.isArray(raw) && raw.length > 0) {
      const list = raw as ExpenseCategory[];
      if (!list.some((c) => c.id === SAVINGS_CATEGORY_ID)) {
        return [...list, SAVINGS_CATEGORY];
      }
      return list;
    }
    return DEFAULT_CATEGORIES;
  }, [settingsMap]);

  const categoriesMap = useMemo(() => {
    const map = new Map<string, ExpenseCategory>();
    for (const c of categories) {
      map.set(c.id, c);
    }
    for (const c of DEFAULT_CATEGORIES) {
      if (!map.has(c.id)) {
        map.set(c.id, c);
      }
    }
    return map;
  }, [categories]);

  const recentMeta = useLiveQuery(async () => {
    const all = await db.transactions.orderBy('id').reverse().limit(150).toArray();
    const totalCount = await db.transactions.count();

    const buildSuggestions = (type: TransactionType): QuickNoteSuggestion[] => {
      const counts = new Map<
        string,
        { count: number; categoryId?: string; paymentMethod?: string }
      >();
      for (const tx of all) {
        if (tx.type !== type) continue;
        const note = tx.note.trim();
        if (!note) continue;
        const prev = counts.get(note);
        if (prev) {
          prev.count += 1;
        } else {
          counts.set(note, {
            count: 1,
            categoryId: tx.categoryId,
            paymentMethod: tx.paymentMethod,
          });
        }
      }
      return Array.from(counts.entries())
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 5)
        .map(([note, meta]) => ({
          note,
          categoryId: meta.categoryId,
          paymentMethod: meta.paymentMethod,
        }));
    };

    const expenseNotes = buildSuggestions('expense');
    const incomeNotes = buildSuggestions('income');

    return {
      totalCount,
      expenseNotes: expenseNotes.length > 0 ? expenseNotes : STARTER_EXPENSE_NOTES,
      incomeNotes: incomeNotes.length > 0 ? incomeNotes : STARTER_INCOME_NOTES,
    };
  }, []) ?? {
    totalCount: 0,
    expenseNotes: STARTER_EXPENSE_NOTES,
    incomeNotes: STARTER_INCOME_NOTES,
  };

  const priorBalance =
    useLiveQuery(async () => {
      if (!carryOverEnabled) return 0;
      const priorTxs = await db.transactions
        .where('monthKey')
        .below(monthKey)
        .toArray();
      let net = 0;
      for (const tx of priorTxs) {
        net += tx.type === 'income' ? tx.amount : -tx.amount;
      }
      return Math.round(net * 100) / 100;
    }, [monthKey, carryOverEnabled]) ?? 0;

  const savingsStats =
    useLiveQuery(async () => {
      const upToMonthTxs = await db.transactions
        .where('monthKey')
        .belowOrEqual(monthKey)
        .toArray();
      return computeSavingsStats(upToMonthTxs, monthKey);
    }, [monthKey]) ?? { balance: 0, monthAdded: 0, monthWithdrawn: 0 };

  const summary = useMemo(
    () =>
      computeMonthSummary({
        monthKey,
        monthTransactions,
        carryOverEnabled,
        priorBalance,
        categoriesMap,
      }),
    [monthKey, monthTransactions, carryOverEnabled, priorBalance, categoriesMap],
  );

  const isCurrentMonth = monthKey === currentRealMonth;

  const classifier = useMemo(
    () => buildExpenseClassifier(allTransactions, categories, classificationRules),
    [allTransactions, categories, classificationRules],
  );

  const allExpenseTransactions = useMemo(
    () => allTransactions.filter((tx) => tx.type === 'expense'),
    [allTransactions],
  );

  const remainingBillsEstimate = useMemo(
    () =>
      estimateRemainingBills({
        bills: recurringBills,
        monthTransactions,
        historicalTransactions: allTransactions,
      }),
    [recurringBills, monthTransactions, allTransactions],
  );

  const safeToSpend = useMemo(() => {
    if (!isCurrentMonth) return null;
    return computeSafeToSpend({
      monthKey,
      remaining: summary.remaining,
      unpaidBillsCount: remainingBillsEstimate.unpaidCount,
      estimatedRemainingBills: remainingBillsEstimate.estimatedTotal,
    });
  }, [isCurrentMonth, monthKey, summary.remaining, remainingBillsEstimate]);

  const eomForecast = useMemo(() => {
    if (!isCurrentMonth) return null;
    const histVarRate = computeHistoricalVariableDailyRate(
      allTransactions,
      recurringBills,
      monthKey,
    );
    return computeEndOfMonthForecast({
      monthKey,
      monthTransactions,
      bills: recurringBills,
      remaining: summary.remaining,
      estimatedRemainingBills: remainingBillsEstimate.estimatedTotal,
      historicalVariableDailyRate: histVarRate,
    });
  }, [
    isCurrentMonth,
    allTransactions,
    recurringBills,
    monthKey,
    monthTransactions,
    summary.remaining,
    remainingBillsEstimate.estimatedTotal,
  ]);

  const sixMonthTrend = useMemo(
    () => computeSixMonthTrend(allTransactions, monthKey),
    [allTransactions, monthKey],
  );

  const duePredictions = useMemo(() => {
    if (!isCurrentMonth) return undefined;
    return computeBillDuePredictions({
      bills: recurringBills,
      monthTransactions,
      historicalTransactions: allTransactions,
      currentMonthKey: monthKey,
      todayDayOfMonth: new Date().getDate(),
    });
  }, [isCurrentMonth, recurringBills, monthTransactions, allTransactions, monthKey]);

  const smartInsights = useMemo(
    () =>
      computeSmartInsights({
        currentMonthKey: monthKey,
        monthTransactions,
        allTransactions,
        categoriesMap,
        bills: recurringBills,
        categoryBudgets,
        carryOverEnabled,
        monthIncome: summary.monthIncome,
        monthSavingsWithdrawn: summary.monthSavingsWithdrawn,
        exchangeRates,
        exchangeRateUpdatedAt,
        currencySymbol: activeCurrency.symbol,
        privacyMode,
      }),
    [
      monthKey,
      monthTransactions,
      allTransactions,
      categoriesMap,
      recurringBills,
      categoryBudgets,
      carryOverEnabled,
      summary.monthIncome,
      summary.monthSavingsWithdrawn,
      exchangeRates,
      exchangeRateUpdatedAt,
      activeCurrency.symbol,
      privacyMode,
    ],
  );

  const goalEta = useMemo(
    () =>
      computeGoalEta({
        savingsGoal,
        savingsBalance: savingsStats.balance,
        allTransactions,
        currentMonthKey: monthKey,
      }),
    [savingsGoal, savingsStats.balance, allTransactions, monthKey],
  );

  const predictedShopping = useMemo(
    () =>
      computePredictedShoppingList({
        allTransactions,
        categories,
        bills: recurringBills,
      }),
    [allTransactions, categories, recurringBills],
  );

  const handleInsightAction = useCallback(
    (action: InsightAction) => {
      if (action.type === 'pay_bill') {
        const bill = recurringBills.find((b) => b.id === action.targetId);
        if (bill) {
          openNewModal('expense', {
            categoryId: bill.categoryId,
            note: bill.name,
            amount: bill.defaultAmount,
            recurringBillId: bill.id,
          });
        }
      } else if (action.type === 'filter_category') {
        setSelectedCategoryId(action.targetId);
      } else if (action.type === 'add_income') {
        openNewModal('income');
      } else if (action.type === 'add_recurring_bill' && action.payload) {
        const nextBill: RecurringBill = {
          id: `bill_${Date.now()}`,
          name: action.payload.name,
          categoryId: action.payload.categoryId,
          defaultAmount: action.payload.defaultAmount,
        };
        void setSetting(SETTINGS_KEYS.RECURRING_BILLS, [
          ...recurringBills,
          nextBill,
        ]).then(() => {
          showToast(`تمت إضافة «${nextBill.name}» إلى الالتزامات الشهرية ✓`);
        });
      }
    },
    [recurringBills, openNewModal, showToast],
  );

  const monthCloseChecklist = useMemo(
    () =>
      computeMonthCloseChecklist({
        currentMonthKey: monthKey,
        bills: recurringBills,
        monthTransactions,
        monthSavingsAdded: savingsStats.monthAdded,
        lastBackupAt,
      }),
    [monthKey, recurringBills, monthTransactions, savingsStats.monthAdded, lastBackupAt],
  );

  const contextualExpenseNotes = useMemo(() => {
    const base = [...recentMeta.expenseNotes];
    const now = new Date();
    const hour = now.getHours();
    const dayOfWeek = now.getDay();
    const dayOfMonth = now.getDate();

    const candidates: QuickNoteSuggestion[] = [];
    if (hour >= 5 && hour < 12) {
      candidates.push({ note: 'عيش', categoryId: 'bakery' });
      candidates.push({ note: 'لبن وزبادي', categoryId: 'groceries' });
    }
    if (dayOfWeek === 4 || dayOfWeek === 5) {
      candidates.push({ note: 'خضار من السوق', categoryId: 'veg_fruit' });
    }
    if (dayOfMonth <= 5 && recurringBills.length > 0) {
      candidates.push({
        note: recurringBills[0].name,
        categoryId: recurringBills[0].categoryId,
      });
    }

    for (const c of candidates) {
      if (base.length >= 6) break;
      if (!base.some((b) => b.note === c.note)) {
        base.push(c);
      }
    }
    return base;
  }, [recentMeta.expenseNotes, recurringBills]);

  const shouldShowBackupReminder = useMemo(() => {
    if (recentMeta.totalCount < 3) return false;
    if (backupDismissedMonth === currentRealMonth) return false;
    if (!lastBackupAt) return true;
    const ageMs = Date.now() - new Date(lastBackupAt).getTime();
    return ageMs > 25 * 24 * 60 * 60 * 1000;
  }, [recentMeta.totalCount, backupDismissedMonth, currentRealMonth, lastBackupAt]);

  const openEditModal = (tx: Transaction) => {
    setEditingTx(tx);
    setTxModalMode(tx.type);
    setTxInitialCategoryId(null);
    setTxInitialPaymentMethod(null);
    setTxInitialNote(null);
    setTxInitialAmount(null);
    setTxInitialRecurringBillId(null);
    setTxModalOpen(true);
  };

  const handleInstallApp = async () => {
    const result = await triggerInstall();
    if (result === 'accepted') {
      showToast('تم تثبيت التطبيق على جهازك بنجاح ✓');
      setSettingsOpen(false);
    } else if (result === 'manual') {
      setSettingsOpen(false);
      setInstallGuideOpen(true);
    }
  };

  const handleQuickBackupNow = async () => {
    try {
      const jsonStr = await exportBackupJson();
      const fileName = `masrouf-el-beit-backup-${new Date().toISOString().slice(0, 10)}.json`;
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const res = await shareOrDownloadFile(
        blob,
        fileName,
        'نسخة احتياطية - مصروف البيت',
      );
      if (res !== 'cancelled') {
        await markBackupCompleted();
        showToast('تم حفظ النسخة الاحتياطية بنجاح ✓');
      }
    } catch {
      showToast('تعذر حفظ النسخة الاحتياطية');
    }
  };

  return (
    <div className="min-h-dvh bg-[#F8FAF9] pb-24">
      {/* Sticky Top Header */}
      <header className="safe-top sticky top-0 z-30 border-b border-teal-900/10 bg-[#F8FAF9]/92 px-4 pb-3 backdrop-blur-md">
        <div className="mx-auto max-w-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-sm shadow-teal-900/20">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold leading-tight text-slate-900">
                  مصروف البيت
                </h1>
              </div>
            </div>

            <div className="no-print flex items-center gap-1.5">
              {!isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallApp}
                  aria-label="تحميل التطبيق للعمل محلياً"
                  title="تحميل التطبيق للعمل بدون إنترنت"
                  className="flex h-10 items-center gap-1.5 rounded-2xl bg-teal-50 px-3 text-xs font-extrabold text-teal-800 shadow-xs ring-1 ring-teal-200/80 hover:bg-teal-100 active:scale-95"
                >
                  <Download className="h-4 w-4" />
                  <span>تثبيت</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setExportModalOpen(true)}
                aria-label="تصدير ومشاركة ملخص الشهر"
                title="مشاركة وتصدير (واتساب / PDF / Excel)"
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-teal-800 shadow-xs ring-1 ring-slate-200/80 hover:bg-teal-50 active:scale-95"
              >
                <Share2 className="h-4.5 w-4.5" />
              </button>

              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="الإعدادات والنسخ الاحتياطي"
                title="الإعدادات والنسخ الاحتياطي"
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-xs ring-1 ring-slate-200/80 hover:bg-slate-100 active:scale-95"
              >
                <Settings className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Month Switcher */}
          <div className="no-print mt-3 flex items-center justify-between gap-1 rounded-2xl bg-white p-1.5 shadow-xs ring-1 ring-slate-200/75">
            <button
              type="button"
              onClick={() => setMonthKey((m) => shiftMonthKey(m, -1))}
              className="flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 active:scale-95"
            >
              <ChevronRight className="h-4 w-4 text-teal-700" />
              <span>الشهر السابق</span>
            </button>

            <button
              type="button"
              onClick={() => setMonthKey(getCurrentMonthKey())}
              title="العودة للشهر الحالي"
              className="rounded-xl px-3 py-1.5 text-sm font-extrabold text-teal-900 hover:bg-teal-50/70"
            >
              {formatMonthArabic(monthKey)}
            </button>

            <button
              type="button"
              onClick={() => setMonthKey((m) => shiftMonthKey(m, 1))}
              className="flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 active:scale-95"
            >
              <span>الشهر التالي</span>
              <ChevronLeft className="h-4 w-4 text-teal-700" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Page Scrollable Content */}
      <main className="mx-auto max-w-lg space-y-4 px-4 pt-4">
        <HeroSummary
          monthIncome={summary.monthIncome}
          carriedOver={summary.carriedOver}
          carryOverEnabled={carryOverEnabled}
          totalSpent={summary.totalSpent}
          todaySpent={summary.todaySpent}
          prevMonthSpent={prevMonthSpent}
          monthSavingsAdded={summary.monthSavingsAdded}
          monthSavingsWithdrawn={summary.monthSavingsWithdrawn}
          isCurrentMonth={isCurrentMonth}
          remaining={summary.remaining}
          dailyAverage={summary.dailyAverage}
          safeToSpend={safeToSpend}
          forecast={eomForecast}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          onTogglePrivacy={() =>
            void setSetting(SETTINGS_KEYS.PRIVACY_MODE, !privacyMode)
          }
        />

        {/* Primary Action Buttons */}
        <section aria-label="إجراءات سريعة" className="no-print space-y-2.5">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => openNewModal('expense')}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#0F766E] px-4 py-4 text-white shadow-md shadow-teal-900/15 transition-transform hover:bg-teal-800 active:scale-[0.97]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/20">
                <Plus className="h-5 w-5" />
              </span>
              <span className="text-sm font-extrabold sm:text-base">
                تسجيل مصروف
              </span>
            </button>

            <button
              type="button"
              onClick={() => openNewModal('income')}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#059669] px-4 py-4 text-white shadow-md shadow-emerald-900/15 transition-transform hover:bg-emerald-700 active:scale-[0.97]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/20">
                <Plus className="h-5 w-5" />
              </span>
              <div className="text-right leading-tight">
                <span className="block text-sm font-extrabold sm:text-base">
                  استلام مصروف
                </span>
                <span className="block text-[10px] font-semibold text-emerald-100">
                  إضافة رصيد
                </span>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setVoiceModalOpen(true)}
            className="flex w-full items-center justify-between gap-2 rounded-2xl border border-teal-200/90 bg-white px-3.5 py-2.5 text-right shadow-xs transition-colors hover:bg-teal-50/50 active:scale-[0.99]"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Mic className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs font-extrabold text-slate-800">
                  إدخال سريع بالصوت أو جملة واحدة
                </span>
                <span className="block text-[10px] font-medium text-slate-500">
                  مثال: «جبت فرخة بـ 220 وطماطم وخيار بـ 55»
                </span>
              </span>
            </span>
            <span className="shrink-0 rounded-xl bg-teal-50 px-2.5 py-1 text-[11px] font-extrabold text-teal-800">
              جرّبي الآن
            </span>
          </button>
        </section>

        {/* Collapsible Savings Box Card + Optional Goal */}
        <SavingsCard
          savingsBalance={savingsStats.balance}
          monthAdded={savingsStats.monthAdded}
          monthWithdrawn={savingsStats.monthWithdrawn}
          savingsGoal={savingsGoal}
          goalEta={goalEta}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          onAddToSavings={() =>
            openNewModal('expense', { categoryId: SAVINGS_CATEGORY_ID })
          }
          onWithdrawFromSavings={() =>
            openNewModal('income', { paymentMethod: SAVINGS_WITHDRAW_METHOD })
          }
          onToast={showToast}
        />

        {/* Recurring Monthly Fixed Obligations */}
        <RecurringBillsCard
          bills={recurringBills}
          monthTransactions={monthTransactions}
          allTransactions={allTransactions}
          categories={categories}
          duePredictions={duePredictions}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          onPayBill={(bill) =>
            openNewModal('expense', {
              categoryId: bill.categoryId,
              note: bill.name,
              amount: bill.defaultAmount,
              recurringBillId: bill.id,
            })
          }
          onToast={showToast}
        />

        {/* Deterministic Smart Insights Strip */}
        <SmartInsightsStrip
          insights={smartInsights}
          onAction={handleInsightAction}
        />

        {/* End-of-Month Closing Checklist (last 4 days of current month) */}
        {isCurrentMonth &&
          monthCloseChecklist.shouldShow &&
          !(
            monthCloseChecklist.allBillsPaid &&
            monthCloseChecklist.hasSavingsThisMonth &&
            monthCloseChecklist.hasBackupThisMonth
          ) && (
            <section
              aria-label="قائمة إغلاق الشهر"
              className="no-print rounded-2xl border border-teal-200/80 bg-white p-3.5 shadow-xs"
            >
              <p className="text-xs font-extrabold text-teal-900">
                قائمة إغلاق {formatMonthArabic(monthKey)}
              </p>
              <div className="mt-2 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    {monthCloseChecklist.allBillsPaid ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-amber-500" />
                    )}
                    <span>
                      {monthCloseChecklist.allBillsPaid
                        ? 'كل الالتزامات الشهرية مدفوعة'
                        : `متبقي ${monthCloseChecklist.unpaidBillsCount} التزام شهري`}
                    </span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    {monthCloseChecklist.hasSavingsThisMonth ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-slate-400" />
                    )}
                    <span>حجز مبلغ في صندوق التحويش</span>
                  </span>
                  {!monthCloseChecklist.hasSavingsThisMonth && (
                    <button
                      type="button"
                      onClick={() =>
                        openNewModal('expense', { categoryId: SAVINGS_CATEGORY_ID })
                      }
                      className="rounded-lg bg-blue-50 px-2 py-1 text-[10px] font-extrabold text-blue-700"
                    >
                      حجز الآن
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    {monthCloseChecklist.hasBackupThisMonth ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-amber-500" />
                    )}
                    <span>حفظ نسخة احتياطية للشهر</span>
                  </span>
                  {!monthCloseChecklist.hasBackupThisMonth && (
                    <button
                      type="button"
                      onClick={handleQuickBackupNow}
                      className="rounded-lg bg-teal-50 px-2 py-1 text-[10px] font-extrabold text-teal-800"
                    >
                      نسخ الآن
                    </button>
                  )}
                </div>
              </div>
            </section>
          )}

        {/* Gentle Monthly Backup Reminder */}
        {shouldShowBackupReminder && (
          <div className="no-print flex items-center justify-between gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <ShieldCheck className="h-5 w-5 shrink-0 text-amber-700" />
              <p className="text-xs font-bold text-amber-900">
                احفظي نسخة احتياطية لبياناتك هذا الشهر لحمايتها من الفقدان
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleQuickBackupNow}
                className="rounded-xl bg-amber-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white active:scale-95"
              >
                حفظ الآن
              </button>
              <button
                type="button"
                aria-label="تأجيل التذكير"
                onClick={() =>
                  void setSetting(
                    SETTINGS_KEYS.BACKUP_DISMISSED_MONTH,
                    currentRealMonth,
                  )
                }
                className="rounded-lg p-1 text-amber-700 hover:bg-amber-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Live Spending Analytics Section */}
        <AnalyticsCard
          breakdown={summary.breakdown}
          totalSpent={summary.totalSpent}
          selectedCategoryId={selectedCategoryId}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          categoryBudgets={categoryBudgets}
          sixMonthTrend={sixMonthTrend}
          onSelectCategory={setSelectedCategoryId}
        />

        {/* Chronological Transaction Ledger */}
        <LedgerList
          transactions={monthTransactions}
          allTransactions={allTransactions}
          categories={categories}
          categoriesMap={categoriesMap}
          classifier={classifier}
          currentMonthKey={monthKey}
          selectedCategoryId={selectedCategoryId}
          privacyMode={privacyMode}
          currencySymbol={activeCurrency.symbol}
          receiptTxIds={receiptTxIds}
          onClearCategoryFilter={() => setSelectedCategoryId(null)}
          onEditTransaction={openEditModal}
        />

        {/* App Version & Copyright Footer */}
        <footer className="no-print pt-2 pb-4 text-center">
          <p className="text-xs font-extrabold text-slate-600">
            مصروف البيت • الإصدار{' '}
            <span dir="ltr" className="tabular-nums-clean text-teal-800">
              v{APP_VERSION}
            </span>
          </p>
          <p dir="ltr" className="mt-0.5 text-[11px] font-semibold text-slate-400">
            {APP_COPYRIGHT}
          </p>
        </footer>
      </main>

      {/* Subtle Floating '+' Button when scrolled */}
      {showFloatingAdd &&
        !txModalOpen &&
        !voiceModalOpen &&
        !settingsOpen &&
        !exportModalOpen &&
        !installGuideOpen && (
          <button
            type="button"
            onClick={() => openNewModal('expense')}
            aria-label="تسجيل مصروف سريع"
            className="no-print fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#0F766E] text-white shadow-xl shadow-teal-900/25 ring-4 ring-white transition-transform hover:bg-teal-800 active:scale-90"
          >
            <Plus className="h-7 w-7" />
          </button>
        )}

      {/* Quick Voice & Egyptian Smart Parser Modal */}
      <QuickVoiceModal
        isOpen={voiceModalOpen}
        categories={categories}
        recurringBills={recurringBills}
        classifier={classifier}
        predictedShopping={predictedShopping}
        currencyCode={currencyCode}
        currencySymbol={activeCurrency.symbol}
        exchangeRates={exchangeRates}
        exchangeRateUpdatedAt={exchangeRateUpdatedAt}
        onClose={() => setVoiceModalOpen(false)}
        onSuccess={showToast}
      />

      {/* Add / Edit Transaction Bottom Sheet */}
      <TransactionModal
        isOpen={txModalOpen}
        mode={txModalMode}
        categories={categories}
        editingTransaction={editingTx}
        initialCategoryId={txInitialCategoryId}
        initialPaymentMethod={txInitialPaymentMethod}
        initialNote={txInitialNote}
        initialAmount={txInitialAmount}
        initialRecurringBillId={txInitialRecurringBillId}
        recurringBills={recurringBills}
        quickNotes={
          (editingTx?.type ?? txModalMode) === 'expense'
            ? contextualExpenseNotes
            : recentMeta.incomeNotes
        }
        classifier={classifier}
        allExpenseTransactions={allExpenseTransactions}
        exchangeRateUpdatedAt={exchangeRateUpdatedAt}
        classificationRules={classificationRules}
        availableSavings={savingsStats.balance}
        currency={activeCurrency}
        exchangeRates={exchangeRates}
        onClose={() => {
          setTxModalOpen(false);
          setEditingTx(null);
          setTxInitialCategoryId(null);
          setTxInitialPaymentMethod(null);
          setTxInitialNote(null);
          setTxInitialAmount(null);
          setTxInitialRecurringBillId(null);
        }}
        onSuccess={showToast}
        onDeleted={(deletedTx, deletedReceiptBlob) =>
          showToast('تم حذف العملية', {
            tx: deletedTx,
            receiptBlob: deletedReceiptBlob,
          })
        }
      />

      {/* Export & Share Modal (WhatsApp / PDF / Excel) */}
      <ExportShareModal
        isOpen={exportModalOpen}
        data={{
          monthKey,
          monthIncome: summary.monthIncome,
          carriedOver: summary.carriedOver,
          carryOverEnabled,
          totalSpent: summary.totalSpent,
          remaining: summary.remaining,
          monthSavingsAdded: summary.monthSavingsAdded,
          monthSavingsWithdrawn: summary.monthSavingsWithdrawn,
          savingsBalance: savingsStats.balance,
          currencySymbol: activeCurrency.symbol,
          breakdown: summary.breakdown,
          transactions: monthTransactions,
          categoriesMap,
        }}
        allTransactions={allTransactions}
        onClose={() => setExportModalOpen(false)}
        onToast={showToast}
      />

      {/* Settings & Backup Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        monthKey={monthKey}
        carryOverEnabled={carryOverEnabled}
        dailyReminderEnabled={dailyReminderEnabled}
        reminderHour={reminderHour}
        currencyCode={currencyCode}
        currencySymbol={activeCurrency.symbol}
        categories={categories}
        categoryBudgets={categoryBudgets}
        classificationRules={classificationRules}
        allTransactions={allTransactions}
        isAppInstalled={isInstalled}
        canPromptInstall={canPromptNatively}
        onInstallApp={handleInstallApp}
        onClose={() => setSettingsOpen(false)}
        onToast={showToast}
      />

      {/* Install Guide Fallback Modal */}
      <InstallGuideModal
        isOpen={installGuideOpen}
        isInstalled={isInstalled}
        onClose={() => setInstallGuideOpen(false)}
      />

      {/* Non-intrusive Toast + Undo Snackbar */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print animate-toast-in fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-slate-900/92 px-4 py-2.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm"
        >
          <span>{toastMessage}</span>
          {undoDeletedData && (
            <button
              type="button"
              onClick={() => {
                const { tx, receiptBlob: blob } = undoDeletedData;
                setUndoDeletedData(null);
                void addTransaction({
                  type: tx.type,
                  amount: tx.amount,
                  categoryId: tx.categoryId,
                  paymentMethod: tx.paymentMethod,
                  recurringBillId: tx.recurringBillId,
                  foreignAmount: tx.foreignAmount,
                  foreignCurrency: tx.foreignCurrency,
                  exchangeRate: tx.exchangeRate,
                  note: tx.note,
                  timestamp: tx.timestamp,
                  monthKey: tx.monthKey,
                }).then(async (newId) => {
                  if (blob) await saveReceipt(newId, blob);
                  showToast('تم استرجاع العملية ✓');
                });
              }}
              className="rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-extrabold text-white active:scale-95"
            >
              تراجع
            </button>
          )}
        </div>
      )}
    </div>
  );
}
