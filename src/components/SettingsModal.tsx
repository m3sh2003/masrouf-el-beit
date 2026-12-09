import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Download,
  ExternalLink,
  KeyRound,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Shield,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { APP_COPYRIGHT, APP_VERSION } from '../constants/appInfo';
import { SUPPORTED_CURRENCIES } from '../constants/currencies';
import {
  CATEGORY_COLOR_PRESETS,
  getCategoryIcon,
  ICON_PICKER_OPTIONS,
  SAVINGS_CATEGORY_ID,
  type CategoryIconName,
  type ExpenseCategory,
} from '../constants/categories';
import {
  exportBackupJson,
  hasPreImportRecoverySnapshot,
  importBackupJson,
  markBackupCompleted,
  MAX_BACKUP_FILE_BYTES,
  resetCategoriesToDefault,
  resetMonthTransactions,
  restorePreImportSnapshot,
  saveCategories,
  SETTINGS_KEYS,
  setSetting,
  type Transaction,
  type UserClassificationRule,
} from '../db/database';
import {
  computeAdaptiveReminderHour,
  computeSuggestedCategoryBudgets,
} from '../utils/insights';
import {
  isNativeCapacitorApp,
  syncDailyReminderNotification,
} from '../utils/notifications';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { shareOrDownloadFile } from '../utils/shareFile';
import {
  formatEGP,
  formatMonthArabic,
  parseNumericInput,
  sanitizeLiveNumericInput,
} from '../utils/format';
import {
  GEMINI_MODEL_OPTIONS,
  getGeminiApiKey,
  getGeminiModel,
  setGeminiApiKey,
  setGeminiModel,
  testGeminiApiKey,
} from '../utils/geminiReceipt';

interface SettingsModalProps {
  isOpen: boolean;
  monthKey: string;
  carryOverEnabled: boolean;
  dailyReminderEnabled: boolean;
  reminderHour?: number;
  currencyCode: string;
  currencySymbol: string;
  categories: ExpenseCategory[];
  categoryBudgets: Record<string, number>;
  classificationRules?: UserClassificationRule[];
  allTransactions?: Transaction[];
  isAppInstalled: boolean;
  canPromptInstall: boolean;
  onInstallApp: () => void;
  onClose: () => void;
  onToast: (message: string) => void;
}

export function SettingsModal({
  isOpen,
  monthKey,
  carryOverEnabled,
  dailyReminderEnabled,
  reminderHour = 21,
  currencyCode,
  currencySymbol,
  categories,
  categoryBudgets,
  classificationRules = [],
  allTransactions = [],
  isAppInstalled,
  canPromptInstall,
  onInstallApp,
  onClose,
  onToast,
}: SettingsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showCategoriesEditor, setShowCategoriesEditor] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [catName, setCatName] = useState('');
  const [catSubtitle, setCatSubtitle] = useState('');
  const [catBudgetText, setCatBudgetText] = useState('');
  const [catIcon, setCatIcon] = useState<CategoryIconName>('wallet');
  const [catColorIdx, setCatColorIdx] = useState(0);

  const [pendingImportText, setPendingImportText] = useState<string | null>(null);
  const [pendingImportFileName, setPendingImportFileName] = useState<string>('');
  const [confirmResetMonth, setConfirmResetMonth] = useState(false);
  const [confirmDeleteCatId, setConfirmDeleteCatId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [includeReceiptsInBackup, setIncludeReceiptsInBackup] = useState(true);
  const [hasRecoveryPoint, setHasRecoveryPoint] = useState(() =>
    hasPreImportRecoverySnapshot(),
  );
  const [showAiOcrSettings, setShowAiOcrSettings] = useState(false);
  const [geminiKeyInput, setGeminiKeyInput] = useState(() => getGeminiApiKey());
  const [geminiModelInput, setGeminiModelInput] = useState(() => getGeminiModel());
  const [isTestingGeminiKey, setIsTestingGeminiKey] = useState(false);
  const [geminiTestMsg, setGeminiTestMsg] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [showRulesEditor, setShowRulesEditor] = useState(false);
  const [newRuleKeyword, setNewRuleKeyword] = useState('');
  const [newRuleCategoryId, setNewRuleCategoryId] = useState(
    categories.find((c) => c.id !== SAVINGS_CATEGORY_ID)?.id ?? 'groceries',
  );

  useModalBehavior(isOpen, onClose);

  if (!isOpen) return null;

  const adaptiveHour = computeAdaptiveReminderHour(allTransactions);
  const formatHourArabic = (h: number) => {
    const period = h >= 12 ? 'مساءً' : 'صباحاً';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12} ${period}`;
  };

  const handleToggleCarryOver = async () => {
    await setSetting(SETTINGS_KEYS.CARRY_OVER_ENABLED, !carryOverEnabled);
    onToast(
      !carryOverEnabled
        ? 'تم تفعيل ترحيل الرصيد من الشهر السابق'
        : 'تم إيقاف ترحيل الرصيد',
    );
  };

  const handleCurrencyChange = async (nextCode: string) => {
    await setSetting(SETTINGS_KEYS.CURRENCY, nextCode);
    const chosen = SUPPORTED_CURRENCIES.find((c) => c.code === nextCode);
    onToast(`تم تغيير العملة إلى ${chosen?.label ?? nextCode} ✓`);
  };

  const handleToggleDailyReminder = async () => {
    const nextVal = !dailyReminderEnabled;
    const res = await syncDailyReminderNotification(nextVal, reminderHour);
    if (res.status === 'denied') {
      onToast('يرجى السماح بالإشعارات من إعدادات الهاتف');
      return;
    }
    await setSetting(SETTINGS_KEYS.DAILY_REMINDER_ENABLED, nextVal);
    if (res.status === 'web-only' && nextVal) {
      onToast('تم حفظ التفضيل (يعمل التذكير تلقائياً داخل نسخة الـ APK)');
    } else {
      onToast(
        nextVal
          ? `تم تفعيل التذكير اليومي الساعة ${formatHourArabic(reminderHour)} ✓`
          : 'تم إيقاف التذكير اليومي',
      );
    }
  };

  const handleApplyAdaptiveReminder = async () => {
    if (adaptiveHour === null) return;
    await setSetting(SETTINGS_KEYS.REMINDER_HOUR, adaptiveHour);
    if (dailyReminderEnabled) {
      await syncDailyReminderNotification(true, adaptiveHour);
    }
    onToast(`تم ضبط التذكير على ${formatHourArabic(adaptiveHour)} ✓`);
  };

  const handleSuggestP75Budgets = async () => {
    const suggested = computeSuggestedCategoryBudgets(
      allTransactions,
      categories,
      monthKey,
    );
    const keys = Object.keys(suggested);
    if (keys.length === 0) {
      onToast('يُشترط وجود شهرين سابقين على الأقل لاقتراح سقوف دقيقة');
      return;
    }
    await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, {
      ...suggested,
      ...categoryBudgets,
    });
    onToast(`تم اقتراح سقوف لـ ${keys.length} بنود حسب تاريخك ✓`);
  };

  const handleExportJson = async () => {
    setIsBusy(true);
    setErrorMsg(null);
    try {
      const jsonStr = await exportBackupJson({
        includeReceipts: includeReceiptsInBackup,
      });
      const fileName = `masrouf-el-beit-backup-${new Date().toISOString().slice(0, 10)}.json`;
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const res = await shareOrDownloadFile(
        blob,
        fileName,
        'نسخة احتياطية - مصروف البيت',
      );
      if (res === 'shared') {
        await markBackupCompleted();
        onToast(
          includeReceiptsInBackup
            ? 'تمت مشاركة النسخة الاحتياطية ✓'
            : 'تمت مشاركة النسخة الخفيفة (بدون صور) ✓',
        );
      } else if (res === 'downloaded') {
        await markBackupCompleted();
        onToast(
          includeReceiptsInBackup
            ? 'تم تنزيل ملف النسخة الاحتياطية ✓'
            : 'تم تنزيل النسخة الخفيفة (بدون صور) ✓',
        );
      }
    } catch {
      setErrorMsg('تعذر تصدير النسخة الاحتياطية');
    } finally {
      setIsBusy(false);
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > MAX_BACKUP_FILE_BYTES) {
      setErrorMsg('حجم الملف المختار يتجاوز الحد الأقصى المسموح (50 ميجابايت)');
      return;
    }

    try {
      const text = await file.text();
      setPendingImportText(text);
      setPendingImportFileName(file.name);
      setErrorMsg(null);
    } catch {
      setErrorMsg('تعذر قراءة الملف المختار');
    }
  };

  const handleConfirmImport = async () => {
    if (!pendingImportText) return;
    setIsBusy(true);
    setErrorMsg(null);
    try {
      const { transactionsCount, skippedCount } =
        await importBackupJson(pendingImportText);
      setHasRecoveryPoint(hasPreImportRecoverySnapshot());
      setPendingImportText(null);
      setPendingImportFileName('');
      onToast(
        skippedCount > 0
          ? `تمت استعادة ${transactionsCount} عملية (وتجاهل ${skippedCount} غير صالحة)`
          : `تمت استعادة ${transactionsCount} عملية بنجاح ✓`,
      );
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'ملف النسخة الاحتياطية غير صالح',
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleRestoreRecoverySnapshot = async () => {
    setIsBusy(true);
    setErrorMsg(null);
    try {
      const { transactionsCount } = await restorePreImportSnapshot();
      setHasRecoveryPoint(false);
      onToast(`تم التراجع واستعادة ${transactionsCount} عملية من نقطة الأمان ✓`);
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر الرجوع لنقطة الاستعادة',
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleResetMonth = async () => {
    setIsBusy(true);
    setErrorMsg(null);
    try {
      const deletedCount = await resetMonthTransactions(monthKey);
      setConfirmResetMonth(false);
      onToast(
        deletedCount > 0
          ? `تم مسح ${deletedCount} عملية من شهر ${formatMonthArabic(monthKey)}`
          : 'لا توجد عمليات لمسحها في هذا الشهر',
      );
      onClose();
    } catch {
      setErrorMsg('تعذر تصفير الشهر');
    } finally {
      setIsBusy(false);
    }
  };

  const startAddCategory = () => {
    setIsAddingCategory(true);
    setEditingCatId(null);
    setCatName('');
    setCatSubtitle('');
    setCatBudgetText('');
    setCatIcon('wallet');
    setCatColorIdx(0);
  };

  const startEditCategory = (cat: ExpenseCategory) => {
    setIsAddingCategory(false);
    setEditingCatId(cat.id);
    setCatName(cat.name);
    setCatSubtitle(cat.subtitle);
    setCatBudgetText(
      categoryBudgets[cat.id] ? String(categoryBudgets[cat.id]) : '',
    );
    setCatIcon(cat.icon);
    const idx = CATEGORY_COLOR_PRESETS.findIndex((p) => p.color === cat.color);
    setCatColorIdx(idx >= 0 ? idx : 0);
  };

  const handleSaveCategory = async () => {
    const trimmed = catName.trim();
    if (!trimmed) {
      setErrorMsg('اكتبي اسم البند أولاً');
      return;
    }

    const preset = CATEGORY_COLOR_PRESETS[catColorIdx] ?? CATEGORY_COLOR_PRESETS[0];
    const parsedBudget = parseNumericInput(catBudgetText);
    const nextBudgets = { ...categoryBudgets };

    if (isAddingCategory) {
      const newId = `custom_${Date.now()}`;
      const newCategory: ExpenseCategory = {
        id: newId,
        name: trimmed,
        subtitle: catSubtitle.trim() || 'بند مخصص',
        icon: catIcon,
        color: preset.color,
        softBg: preset.softBg,
        textColor: preset.textColor,
        ringColor: preset.ringColor,
        isCustom: true,
      };
      await saveCategories([...categories, newCategory]);
      if (Number.isFinite(parsedBudget) && parsedBudget > 0) {
        nextBudgets[newId] = Math.round(parsedBudget * 100) / 100;
        await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, nextBudgets);
      }
      setIsAddingCategory(false);
      onToast('تمت إضافة البند الجديد ✓');
    } else if (editingCatId) {
      const updated = categories.map((c) =>
        c.id === editingCatId
          ? {
              ...c,
              name: trimmed,
              subtitle: catSubtitle.trim() || c.subtitle,
              icon: catIcon,
              color: preset.color,
              softBg: preset.softBg,
              textColor: preset.textColor,
              ringColor: preset.ringColor,
            }
          : c,
      );
      await saveCategories(updated);
      if (editingCatId !== SAVINGS_CATEGORY_ID) {
        if (Number.isFinite(parsedBudget) && parsedBudget > 0) {
          nextBudgets[editingCatId] = Math.round(parsedBudget * 100) / 100;
        } else {
          delete nextBudgets[editingCatId];
        }
        await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, nextBudgets);
      }
      setEditingCatId(null);
      onToast('تم تعديل البند ✓');
    }
    setErrorMsg(null);
  };

  const handleDeleteCustomCategory = async (catId: string) => {
    if (categories.length <= 1) return;
    await saveCategories(categories.filter((c) => c.id !== catId));
    if (catId in categoryBudgets) {
      const nextBudgets = { ...categoryBudgets };
      delete nextBudgets[catId];
      await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, nextBudgets);
    }
    setConfirmDeleteCatId(null);
    onToast('تم حذف البند');
  };

  const handleResetCategories = async () => {
    await resetCategoriesToDefault();
    setEditingCatId(null);
    setIsAddingCategory(false);
    onToast('تمت استعادة البنود الافتراضية ✓');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="الإعدادات والنسخ الاحتياطي"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up safe-bottom max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              الإعدادات والنسخ الاحتياطي
            </h3>
            <p className="text-xs text-slate-500">
              بياناتك محفوظة على جهازك 100% بدون إنترنت
            </p>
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

        {errorMsg && (
          <div className="mt-3 rounded-2xl bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 ring-1 ring-rose-200">
            {errorMsg}
          </div>
        )}

        <div className="mt-4 space-y-3.5">
          {/* Install App Locally (PWA) */}
          <div className="rounded-2xl border border-teal-200/80 bg-teal-50/50 p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white">
                  {isAppInstalled ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Smartphone className="h-4 w-4" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {isAppInstalled
                      ? 'التطبيق مثبت ويعمل محلياً'
                      : 'تحميل التطبيق على الموبايل'}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {isAppInstalled
                      ? 'التطبيق يعمل الآن بشكل مستقل بدون إنترنت 100%'
                      : canPromptInstall
                        ? 'ثبتي التطبيق على الشاشة الرئيسية ليعمل أوفلاين بدون سيرفر'
                        : 'أضيفي التطبيق للشاشة الرئيسية ليعمل محلياً بدون إنترنت'}
                  </p>
                </div>
              </div>

              {!isAppInstalled && (
                <button
                  type="button"
                  onClick={onInstallApp}
                  className="shrink-0 rounded-xl bg-[#0F766E] px-3 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-teal-800 active:scale-95"
                >
                  تثبيت
                </button>
              )}
            </div>
          </div>

          {/* Currency Selector */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Coins className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">العملة المستخدمة</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    لتغيير رمز العرض فقط — لا يحوّل المبالغ المسجلة سابقاً
                  </p>
                </div>
              </div>

              <select
                value={currencyCode}
                onChange={(e) => void handleCurrencyChange(e.target.value)}
                aria-label="العملة المستخدمة"
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-extrabold text-slate-800 focus:border-teal-600 focus:outline-none"
              >
                {SUPPORTED_CURRENCIES.map((cur) => (
                  <option key={cur.code} value={cur.code}>
                    {cur.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Carry Over Setting */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <RefreshCw className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  ترحيل الرصيد المتبقي من الشهر السابق
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  يضيف ما تبقى (أو العجز) من الشهور السابقة تلقائياً للشهر الحالي
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={carryOverEnabled}
              aria-label="تفعيل أو إيقاف ترحيل الرصيد المتبقي من الشهر السابق"
              onClick={handleToggleCarryOver}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                carryOverEnabled ? 'bg-teal-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  carryOverEnabled ? '-translate-x-6' : '-translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Daily Adaptive Reminder (Capacitor APK) */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Bell className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    تذكير يومي الساعة {formatHourArabic(reminderHour)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {isNativeCapacitorApp()
                      ? 'إشعار يومي: هل سجّلتي مصاريف النهارده؟'
                      : 'تذكير محلي يومي (يعمل تلقائياً عند التغليف كـ Android APK)'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={dailyReminderEnabled}
                aria-label="تفعيل أو إيقاف التذكير اليومي"
                onClick={handleToggleDailyReminder}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                  dailyReminderEnabled ? 'bg-teal-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    dailyReminderEnabled ? '-translate-x-6' : '-translate-x-1'
                  }`}
                />
              </button>
            </div>

            {adaptiveHour !== null && adaptiveHour !== reminderHour && (
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-amber-50/80 px-3 py-2 text-[11px] font-bold text-amber-900 ring-1 ring-amber-200/80">
                <span>
                  وقتك المعتاد للتسجيل: {formatHourArabic(adaptiveHour)}
                </span>
                <button
                  type="button"
                  onClick={() => void handleApplyAdaptiveReminder()}
                  className="shrink-0 rounded-lg bg-amber-600 px-2.5 py-1 text-[10px] font-extrabold text-white active:scale-95"
                >
                  تكييف التذكير
                </button>
              </div>
            )}
          </div>

          {/* Categories Editor Collapsible */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => setShowCategoriesEditor((prev) => !prev)}
              className="flex w-full items-center justify-between text-right"
            >
              <div>
                <p className="text-sm font-bold text-slate-900">
                  بنود المصاريف ({categories.length})
                </p>
                <p className="text-xs text-slate-500">
                  تعديل أسماء البنود أو إضافة بند جديد
                </p>
              </div>
              {showCategoriesEditor ? (
                <ChevronUp className="h-5 w-5 text-slate-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-500" />
              )}
            </button>

            {showCategoriesEditor && (
              <div className="mt-3 space-y-2.5 border-t border-slate-200/70 pt-3">
                {/* Add / Edit Category Form */}
                {(isAddingCategory || editingCatId) && (
                  <div className="space-y-2.5 rounded-2xl bg-white p-3 ring-1 ring-teal-200">
                    <p className="text-xs font-extrabold text-teal-800">
                      {isAddingCategory ? 'إضافة بند جديد' : 'تعديل البند'}
                    </p>
                    <input
                      type="text"
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
                      placeholder="اسم البند (مثال: مصروفات العربية)"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={catSubtitle}
                      onChange={(e) => setCatSubtitle(e.target.value)}
                      placeholder="وصف مختصر (اختياري)"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 focus:border-teal-600 focus:outline-none"
                    />
                    {editingCatId !== SAVINGS_CATEGORY_ID && (
                      <input
                        type="text"
                        inputMode="decimal"
                        value={catBudgetText}
                        onChange={(e) =>
                          setCatBudgetText(sanitizeLiveNumericInput(e.target.value))
                        }
                        placeholder={`سقف الميزانية الشهري بالـ ${currencySymbol} (اختياري)`}
                        className="tabular-nums-clean w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 focus:border-teal-600 focus:outline-none"
                      />
                    )}

                    {/* Color swatches */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {CATEGORY_COLOR_PRESETS.map((preset, idx) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setCatColorIdx(idx)}
                          className={`h-6 w-6 rounded-full transition-transform ${
                            catColorIdx === idx
                              ? 'scale-110 ring-2 ring-slate-800 ring-offset-1'
                              : ''
                          }`}
                          style={{ backgroundColor: preset.color }}
                          aria-label={preset.id}
                        />
                      ))}
                    </div>

                    {/* Icon picker */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {ICON_PICKER_OPTIONS.map((opt) => {
                        const IconComp = getCategoryIcon(opt.name);
                        const active = catIcon === opt.name;
                        return (
                          <button
                            key={opt.name}
                            type="button"
                            onClick={() => setCatIcon(opt.name)}
                            title={opt.label}
                            className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all ${
                              active
                                ? 'bg-teal-600 text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            <IconComp className="h-4 w-4" />
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleSaveCategory}
                        className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-teal-600 py-2 text-xs font-extrabold text-white active:scale-95"
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>حفظ</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingCategory(false);
                          setEditingCatId(null);
                        }}
                        className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600"
                      >
                        إلغاء
                      </button>
                    </div>
                  </div>
                )}

                <div className="max-h-52 space-y-1.5 overflow-y-auto pl-1">
                  {categories.map((cat) => {
                    const Icon = getCategoryIcon(cat.icon);
                    return (
                      <div
                        key={cat.id}
                        className="flex items-center justify-between gap-2 rounded-xl bg-white px-2.5 py-2 ring-1 ring-slate-200/60"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: cat.softBg,
                              color: cat.textColor,
                            }}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0">
                            <span className="block truncate text-xs font-bold text-slate-800">
                              {cat.name}
                            </span>
                            {categoryBudgets[cat.id] > 0 && (
                              <span className="tabular-nums-clean block text-[10px] font-semibold text-teal-700">
                                السقف: {formatEGP(categoryBudgets[cat.id], currencySymbol)}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEditCategory(cat)}
                            aria-label={`تعديل ${cat.name}`}
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          {cat.isCustom &&
                            (confirmDeleteCatId === cat.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCustomCategory(cat.id)}
                                  className="rounded-lg bg-rose-600 px-2 py-1 text-[10px] font-extrabold text-white active:scale-95"
                                >
                                  تأكيد
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteCatId(null)}
                                  className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600"
                                >
                                  إلغاء
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteCatId(cat.id)}
                                aria-label={`حذف ${cat.name}`}
                                className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={startAddCategory}
                    className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-2 text-xs font-extrabold text-white active:scale-95"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>إضافة بند جديد</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSuggestP75Budgets()}
                    className="inline-flex items-center gap-1 rounded-xl bg-teal-50 px-3 py-2 text-xs font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-100 active:scale-95"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>اقترحي سقوفاً (p75)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetCategories}
                    className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>استعادة الافتراضي</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Transparent User Classification Rules */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => setShowRulesEditor((prev) => !prev)}
              className="flex w-full items-center justify-between text-right"
            >
              <div>
                <p className="text-sm font-bold text-slate-900">
                  قواعد التصنيف السريعة ({classificationRules.length})
                </p>
                <p className="text-xs text-slate-500">
                  مثال: أي ملاحظة فيها «كارفور» ← بقالة وسوبر ماركت
                </p>
              </div>
              {showRulesEditor ? (
                <ChevronUp className="h-5 w-5 text-slate-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-500" />
              )}
            </button>

            {showRulesEditor && (
              <div className="mt-3 space-y-2.5 border-t border-slate-200/70 pt-3">
                <div className="flex flex-col gap-2 rounded-2xl bg-white p-2.5 ring-1 ring-slate-200">
                  <input
                    type="text"
                    value={newRuleKeyword}
                    onChange={(e) => setNewRuleKeyword(e.target.value)}
                    placeholder="كلمة في الملاحظة (مثال: كارفور)"
                    className="w-full rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <select
                      value={newRuleCategoryId}
                      onChange={(e) => setNewRuleCategoryId(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 focus:border-teal-600 focus:outline-none"
                    >
                      {categories
                        .filter((c) => c.id !== SAVINGS_CATEGORY_ID)
                        .map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const kw = newRuleKeyword.trim();
                        if (kw.length < 2) {
                          onToast('اكتبي كلمة من حرفين على الأقل');
                          return;
                        }
                        const rule: UserClassificationRule = {
                          id: `rule_${Date.now()}`,
                          keyword: kw,
                          categoryId: newRuleCategoryId,
                        };
                        void setSetting(SETTINGS_KEYS.CLASSIFICATION_RULES, [
                          ...classificationRules,
                          rule,
                        ]);
                        setNewRuleKeyword('');
                        onToast('تمت إضافة القاعدة ✓');
                      }}
                      className="shrink-0 rounded-xl bg-teal-700 px-3 py-2 text-xs font-extrabold text-white active:scale-95"
                    >
                      إضافة
                    </button>
                  </div>
                </div>

                {classificationRules.length > 0 && (
                  <div className="max-h-40 space-y-1.5 overflow-y-auto">
                    {classificationRules.map((rule) => {
                      const catName =
                        categories.find((c) => c.id === rule.categoryId)?.name ??
                        rule.categoryId;
                      return (
                        <div
                          key={rule.id}
                          className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs ring-1 ring-slate-200/70"
                        >
                          <span className="truncate font-bold text-slate-800">
                            «{rule.keyword}» ←{' '}
                            <span className="text-teal-700">{catName}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              void setSetting(
                                SETTINGS_KEYS.CLASSIFICATION_RULES,
                                classificationRules.filter((r) => r.id !== rule.id),
                              );
                              onToast('تم حذف القاعدة');
                            }}
                            aria-label="حذف القاعدة"
                            className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Backup & Restore */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <p className="text-sm font-bold text-slate-900">النسخ الاحتياطي</p>
            <p className="mt-0.5 text-xs text-slate-500">
              احفظي نسخة من بياناتك على الموبايل أو استعيدي نسخة سابقة
            </p>

            <label className="mt-2.5 flex cursor-pointer items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-700 ring-1 ring-slate-200/80">
              <input
                type="checkbox"
                checked={includeReceiptsInBackup}
                onChange={(e) => setIncludeReceiptsInBackup(e.target.checked)}
                className="h-4 w-4 rounded accent-teal-700"
              />
              <span>تضمين صور الفواتير في النسخة (قد يكبر حجم الملف)</span>
            </label>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={isBusy}
                onClick={handleExportJson}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 py-2.5 text-xs font-extrabold text-white shadow-xs active:scale-95 disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                <span>تصدير JSON</span>
              </button>

              <button
                type="button"
                disabled={isBusy}
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-extrabold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-100 active:scale-95 disabled:opacity-60"
              >
                <Upload className="h-4 w-4" />
                <span>استيراد JSON</span>
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileSelected}
              className="hidden"
            />

            {pendingImportText && (
              <div className="mt-3 space-y-2 rounded-xl border border-amber-300 bg-amber-50 p-3">
                <p className="text-xs font-bold text-amber-900">
                  استبدال البيانات الحالية بالملف: {pendingImportFileName}؟
                </p>
                <p className="text-[11px] font-medium text-amber-800">
                  سيتم حفظ نقطة أمان تلقائية لبياناتك الحالية قبل الاستبدال، ويمكنك أيضاً تنزيل نسخة احتياطية كاملة أولاً.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleConfirmImport}
                    className="flex-1 rounded-lg bg-amber-600 px-3 py-2 text-xs font-extrabold text-white active:scale-95"
                  >
                    نعم، استعادة الآن
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleExportJson}
                    className="rounded-lg bg-white px-2.5 py-2 text-[11px] font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-50"
                  >
                    احفظي الحالية أولاً
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPendingImportText(null);
                      setPendingImportFileName('');
                    }}
                    className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-700 ring-1 ring-slate-200"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            )}

            {hasRecoveryPoint && !pendingImportText && (
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-teal-50/90 px-3 py-2 text-[11px] ring-1 ring-teal-200">
                <span className="font-bold text-teal-900">
                  تتوفر نقطة أمان لما قبل آخر استعادة
                </span>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => void handleRestoreRecoverySnapshot()}
                  className="shrink-0 rounded-lg bg-white px-2.5 py-1 font-extrabold text-teal-800 ring-1 ring-teal-300 hover:bg-teal-100 active:scale-95"
                >
                  تراجع عن الاستعادة
                </button>
              </div>
            )}
          </div>

          {/* Reset Selected Month */}
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-3.5">
            {!confirmResetMonth ? (
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-rose-900">
                    تصفير شهر {formatMonthArabic(monthKey)}
                  </p>
                  <p className="text-xs text-rose-700/80">
                    حذف جميع المصاريف والمبالغ المستلمة في هذا الشهر فقط
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmResetMonth(true)}
                  className="shrink-0 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-rose-700 ring-1 ring-rose-300 hover:bg-rose-100 active:scale-95"
                >
                  تصفير الشهر
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-start gap-2 text-xs font-bold text-rose-800">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    هل أنتِ متأكدة من مسح كل عمليات شهر {formatMonthArabic(monthKey)}؟ لا يمكن التراجع بعد الحذف.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleResetMonth}
                    className="flex-1 rounded-xl bg-rose-600 py-2.5 text-xs font-extrabold text-white active:scale-95"
                  >
                    تأكيد مسح الشهر
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetMonth(false)}
                    className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200"
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Optional BYOK Gemini Receipt OCR */}
          <div className="rounded-2xl bg-slate-50/90 p-3.5 ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => setShowAiOcrSettings((prev) => !prev)}
              className="flex w-full items-center justify-between text-right"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    قراءة الفواتير تلقائياً (اختياري)
                  </p>
                  <p className="text-xs text-slate-500">
                    {geminiKeyInput.trim()
                      ? 'مفتاح Gemini مضاف — يظهر زر القراءة على صور الفواتير'
                      : 'مطفأة افتراضياً — الإنترنت يُستخدم فقط للميزات الاختيارية عند طلبها'}
                  </p>
                </div>
              </div>
              {showAiOcrSettings ? (
                <ChevronUp className="h-5 w-5 text-slate-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-slate-500" />
              )}
            </button>

            {showAiOcrSettings && (
              <div className="mt-3 space-y-2.5 border-t border-slate-200/70 pt-3">
                <p className="text-[11px] leading-relaxed text-slate-600">
                  يمكنك إضافة مفتاح مجاني من{' '}
                  <strong className="text-slate-800">Google AI Studio</strong>{' '}
                  لقراءة صور الفواتير الورقية. تُرسل الصورة فقط عند الضغط على زر الاستخراج، ويُحفظ المفتاح محلياً ولا يدخل النسخ الاحتياطي.
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex flex-1 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2">
                    <KeyRound className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <input
                      type="password"
                      dir="ltr"
                      value={geminiKeyInput}
                      onChange={(e) => {
                        setGeminiKeyInput(e.target.value);
                        setGeminiTestMsg(null);
                      }}
                      placeholder="AIza..."
                      aria-label="مفتاح Gemini API"
                      className="w-full bg-transparent text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={isTestingGeminiKey || !geminiKeyInput.trim()}
                    onClick={async () => {
                      setIsTestingGeminiKey(true);
                      setGeminiTestMsg(null);
                      const res = await testGeminiApiKey(
                        geminiKeyInput,
                        geminiModelInput,
                      );
                      setGeminiTestMsg({ ok: res.ok, text: res.message });
                      setIsTestingGeminiKey(false);
                    }}
                    className="rounded-xl bg-white px-2.5 py-2 text-xs font-extrabold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 active:scale-95 disabled:opacity-50"
                  >
                    {isTestingGeminiKey ? 'فحص...' : 'اختبار'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGeminiApiKey(geminiKeyInput);
                      setGeminiModel(geminiModelInput);
                      onToast(
                        geminiKeyInput.trim()
                          ? 'تم حفظ إعدادات قراءة الفواتير محلياً ✓'
                          : 'تم إزالة المفتاح وإيقاف قراءة الفواتير',
                      );
                    }}
                    className="rounded-xl bg-teal-700 px-3 py-2 text-xs font-extrabold text-white active:scale-95"
                  >
                    حفظ
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="gemini-model-select"
                    className="text-[11px] font-bold text-slate-600"
                  >
                    النموذج المستخدم:
                  </label>
                  <select
                    id="gemini-model-select"
                    dir="ltr"
                    value={geminiModelInput}
                    onChange={(e) => {
                      setGeminiModelInput(e.target.value);
                      setGeminiModel(e.target.value);
                      setGeminiTestMsg(null);
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-800 focus:border-teal-600 focus:outline-none"
                  >
                    {GEMINI_MODEL_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {geminiTestMsg && (
                  <p
                    className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold ${
                      geminiTestMsg.ok
                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                        : 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                    }`}
                  >
                    {geminiTestMsg.text}
                  </p>
                )}

                {geminiKeyInput.trim() && (
                  <button
                    type="button"
                    onClick={() => {
                      setGeminiKeyInput('');
                      setGeminiApiKey('');
                      setGeminiTestMsg(null);
                      onToast('تم مسح مفتاح Gemini API');
                    }}
                    className="text-[11px] font-bold text-rose-600 hover:underline"
                  >
                    مسح المفتاح وإيقاف الميزة
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Smart User Guide Link */}
          <a
            href="./guide.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl bg-teal-50/75 px-3.5 py-3 text-xs font-bold text-teal-900 ring-1 ring-teal-200/80 hover:bg-teal-100/70"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-teal-700" />
              <span>دليل المميزات الذكية (شرح بالصور والأمثلة)</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-teal-600" />
          </a>

          {/* Privacy Policy Link */}
          <a
            href="./privacy.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl bg-slate-50/90 px-3.5 py-3 text-xs font-bold text-slate-700 ring-1 ring-slate-200/70 hover:bg-slate-100"
          >
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-teal-700" />
              <span>سياسة الخصوصية (Privacy Policy)</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </a>

          {/* App Version & Copyright */}
          <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 px-3.5 py-3 text-center">
            <p className="text-xs font-extrabold text-slate-700">
              تطبيق مصروف البيت — الإصدار{' '}
              <span dir="ltr" className="tabular-nums-clean text-teal-800">
                v{APP_VERSION}
              </span>
            </p>
            <p dir="ltr" className="mt-0.5 text-[11px] font-semibold text-slate-500">
              {APP_COPYRIGHT}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
