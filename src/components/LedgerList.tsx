import { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  Camera,
  Clock,
  PiggyBank,
  ReceiptText,
  Search,
  X,
} from 'lucide-react';
import {
  getCategoryIcon,
  MISC_CATEGORY,
  SAVINGS_CATEGORY_ID,
  SAVINGS_WITHDRAW_METHOD,
  type ExpenseCategory,
} from '../constants/categories';
import { getCurrencyByCode } from '../constants/currencies';
import type { Transaction } from '../db/database';
import {
  formatDateHeaderArabic,
  formatEGP,
  formatNumber,
  formatTimeArabic,
  normalizeArabicText,
  toLocalDateKey,
} from '../utils/format';
import { resolveExpenseCategoryId } from '../utils/summary';
import type { ExpenseClassifier } from '../utils/classifier';
import { evaluateNaturalLanguageQuery } from '../utils/naturalSearch';

export type LedgerFilterTab = 'all' | 'expense' | 'income';

interface LedgerListProps {
  transactions: Transaction[];
  allTransactions?: Transaction[];
  categories?: ExpenseCategory[];
  categoriesMap: Map<string, ExpenseCategory>;
  classifier?: ExpenseClassifier;
  currentMonthKey?: string;
  selectedCategoryId: string | null;
  privacyMode: boolean;
  currencySymbol: string;
  receiptTxIds: Set<number>;
  onClearCategoryFilter: () => void;
  onEditTransaction: (tx: Transaction) => void;
}

export function LedgerList({
  transactions,
  allTransactions = transactions,
  categories = [],
  categoriesMap,
  classifier,
  currentMonthKey,
  selectedCategoryId,
  privacyMode,
  currencySymbol,
  receiptTxIds,
  onClearCategoryFilter,
  onEditTransaction,
}: LedgerListProps) {
  const [filterTab, setFilterTab] = useState<LedgerFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllPeriodMatches, setShowAllPeriodMatches] = useState(true);

  const naturalAnswer = useMemo(
    () =>
      evaluateNaturalLanguageQuery({
        rawQuery: searchQuery,
        allTransactions,
        categories,
        categoriesMap,
        classifier,
        currentMonthKey,
      }),
    [
      searchQuery,
      allTransactions,
      categories,
      categoriesMap,
      classifier,
      currentMonthKey,
    ],
  );

  const filteredTransactions = useMemo(() => {
    const q = normalizeArabicText(searchQuery);
    const sourceList =
      naturalAnswer && showAllPeriodMatches ? allTransactions : transactions;
    const matchedIdsSet = naturalAnswer
      ? new Set(naturalAnswer.matchedTransactionIds)
      : null;

    return [...sourceList]
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      )
      .filter((tx) => {
        if (selectedCategoryId) {
          if (
            tx.type !== 'expense' ||
            resolveExpenseCategoryId(tx.categoryId, categoriesMap) !== selectedCategoryId
          ) {
            return false;
          }
        }
        if (filterTab === 'expense' && tx.type !== 'expense') return false;
        if (filterTab === 'income' && tx.type !== 'income') return false;

        if (matchedIdsSet) {
          if (!showAllPeriodMatches) return true;
          return tx.id !== undefined && matchedIdsSet.has(tx.id);
        }

        if (q) {
          const catName =
            tx.type === 'expense'
              ? (categoriesMap.get(
                  resolveExpenseCategoryId(tx.categoryId, categoriesMap),
                )?.name ?? MISC_CATEGORY.name)
              : 'استلام مصروف';
          const method = tx.paymentMethod ?? '';
          const note = tx.note ?? '';
          const haystack = normalizeArabicText(`${catName} ${method} ${note}`);
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
  }, [
    transactions,
    allTransactions,
    selectedCategoryId,
    filterTab,
    searchQuery,
    categoriesMap,
    naturalAnswer,
    showAllPeriodMatches,
  ]);

  const groupedByDate = useMemo(() => {
    const groups = new Map<
      string,
      { dateKey: string; items: Transaction[]; daySpent: number; dayIncome: number }
    >();

    for (const tx of filteredTransactions) {
      const dateKey = toLocalDateKey(tx.timestamp);
      const isRealExpense =
        tx.type === 'expense' && tx.categoryId !== SAVINGS_CATEGORY_ID;
      const isRealIncome =
        tx.type === 'income' && tx.paymentMethod !== SAVINGS_WITHDRAW_METHOD;
      const spentDelta = isRealExpense ? tx.amount : 0;
      const incomeDelta = isRealIncome ? tx.amount : 0;

      const existing = groups.get(dateKey);
      if (existing) {
        existing.items.push(tx);
        existing.daySpent += spentDelta;
        existing.dayIncome += incomeDelta;
      } else {
        groups.set(dateKey, {
          dateKey,
          items: [tx],
          daySpent: spentDelta,
          dayIncome: incomeDelta,
        });
      }
    }

    return Array.from(groups.values());
  }, [filteredTransactions]);

  const activeCategory = selectedCategoryId
    ? categoriesMap.get(selectedCategoryId)
    : undefined;

  const mask = (amt: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amt, currencySymbol);

  return (
    <section
      aria-label="سجل المصاريف والمبالغ المستلمة"
      className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ReceiptText className="h-4 w-4" />
          </div>
          <h2 className="text-base font-bold text-slate-900">
            سجل المصاريف والمبالغ المستلمة
          </h2>
        </div>
        <span className="tabular-nums-clean rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
          {filteredTransactions.length}
        </span>
      </div>

      {/* Selected Category Filter Chip */}
      {activeCategory && (
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-teal-50 px-3 py-2 ring-1 ring-teal-200">
          <span className="text-xs font-bold text-teal-900">
            تصفية البند: {activeCategory.name}
          </span>
          <button
            type="button"
            onClick={onClearCategoryFilter}
            className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-teal-800 shadow-xs active:scale-95"
          >
            <span>عرض الكل</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="mt-3.5 grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100/90 p-1">
        {(
          [
            { id: 'all', label: 'الكل' },
            { id: 'expense', label: 'المصاريف' },
            { id: 'income', label: 'المستلم' },
          ] as const
        ).map((tab) => {
          const active = filterTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`rounded-xl py-2 text-xs font-extrabold transition-all ${
                active
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search Box */}
      <div className="relative mt-3">
        <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحثي أو اسألي: صرفنا كام على الفراخ الشهر اللي فات؟"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-2.5 pr-10 pl-9 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            aria-label="مسح البحث"
            onClick={() => setSearchQuery('')}
            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Natural-Language Query Answer Card */}
      {naturalAnswer && (
        <div className="mt-2.5 rounded-2xl border border-teal-200 bg-teal-50/80 p-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-extrabold text-teal-950">
              {naturalAnswer.topicLabel} — {naturalAnswer.periodLabel}
            </span>
            <span className="tabular-nums-clean text-sm font-extrabold text-teal-800">
              {mask(naturalAnswer.totalSpent)}
            </span>
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-teal-800/90">
              عدد العمليات: {naturalAnswer.count}
              {naturalAnswer.previousTotal !== null &&
                naturalAnswer.previousTotal > 0 && (
                  <span className="mr-2">
                    • مقارنة بالفترة السابقة: {mask(naturalAnswer.previousTotal)}
                  </span>
                )}
            </p>
            <button
              type="button"
              onClick={() => setShowAllPeriodMatches((prev) => !prev)}
              className="rounded-lg bg-white/90 px-2 py-1 text-[10px] font-extrabold text-teal-800 ring-1 ring-teal-200 hover:bg-white active:scale-95"
            >
              {showAllPeriodMatches
                ? 'عرض سجل الشهر كاملاً'
                : 'عرض العمليات المكوّنة للإجابة'}
            </button>
          </div>
        </div>
      )}

      {/* Grouped Entries */}
      {groupedByDate.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
          <p className="text-sm font-bold text-slate-600">
            {transactions.length === 0
              ? 'السجل فاضي في الشهر ده'
              : 'مفيش نتائج مطابقة للبحث أو التصفية'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {transactions.length === 0
              ? 'اضغطي على "تسجيل مصروف" أو "استلام مصروف" فوق للبدء'
              : 'جربي مسح كلمة البحث أو اختيار "الكل"'}
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {groupedByDate.map((group) => (
            <div key={group.dateKey}>
              {/* Date Group Header */}
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-xs font-extrabold text-slate-600">
                  {formatDateHeaderArabic(group.dateKey)}
                </span>
                <div className="flex items-center gap-2 text-[11px] font-bold">
                  {group.dayIncome > 0 && (
                    <span className="tabular-nums-clean text-emerald-700">
                      {privacyMode ? '+ ••••' : `+ ${formatEGP(group.dayIncome, currencySymbol)}`}
                    </span>
                  )}
                  {group.daySpent > 0 && (
                    <span className="tabular-nums-clean text-rose-600">
                      {privacyMode ? '- ••••' : `- ${formatEGP(group.daySpent, currencySymbol)}`}
                    </span>
                  )}
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/40">
                {group.items.map((tx) => {
                  const isIncome = tx.type === 'income';
                  const isSavingsWithdraw =
                    isIncome && tx.paymentMethod === SAVINGS_WITHDRAW_METHOD;
                  const cat = tx.categoryId
                    ? categoriesMap.get(
                        resolveExpenseCategoryId(tx.categoryId, categoriesMap),
                      )
                    : undefined;
                  const Icon = isSavingsWithdraw
                    ? PiggyBank
                    : isIncome
                      ? ArrowDownLeft
                      : getCategoryIcon(cat?.icon);

                  return (
                    <button
                      key={tx.id ?? tx.timestamp}
                      type="button"
                      onClick={() => onEditTransaction(tx)}
                      className="flex w-full items-center justify-between gap-3 bg-white px-3.5 py-3 text-right transition-colors hover:bg-slate-50/80 active:bg-slate-100/70"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
                          style={
                            isSavingsWithdraw
                              ? { backgroundColor: '#EFF6FF', color: '#1D4ED8' }
                              : isIncome
                                ? { backgroundColor: '#ECFDF5', color: '#059669' }
                                : {
                                    backgroundColor: cat?.softBg ?? '#F1F5F9',
                                    color: cat?.textColor ?? '#334155',
                                  }
                          }
                        >
                          <Icon className="h-5 w-5" />
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate text-sm font-bold text-slate-900">
                              {isSavingsWithdraw
                                ? 'سحب من التحويش'
                                : isIncome
                                  ? 'استلام مصروف'
                                  : (cat?.name ?? 'مصروف')}
                            </span>
                            {isIncome && tx.paymentMethod && !isSavingsWithdraw && (
                              <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                                {tx.paymentMethod}
                              </span>
                            )}
                          </div>

                          {tx.note && (
                            <p className="mt-0.5 truncate text-xs font-medium text-slate-500">
                              {tx.note}
                            </p>
                          )}

                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-400">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span className="tabular-nums-clean">
                                {formatTimeArabic(tx.timestamp)}
                              </span>
                            </span>
                            {tx.foreignAmount && tx.foreignCurrency && (
                              <span className="tabular-nums-clean rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                                {privacyMode
                                  ? `•••• ${getCurrencyByCode(tx.foreignCurrency).symbol}`
                                  : `${formatNumber(tx.foreignAmount)} ${getCurrencyByCode(tx.foreignCurrency).symbol} × ${tx.exchangeRate}`}
                              </span>
                            )}
                            {tx.id !== undefined && receiptTxIds.has(tx.id) && (
                              <span
                                title="مرفق صورة فاتورة"
                                className="inline-flex items-center gap-0.5 rounded bg-teal-50 px-1.5 py-0.5 text-[10px] font-bold text-teal-700"
                              >
                                <Camera className="h-2.5 w-2.5" />
                                <span>فاتورة</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 text-left">
                        <span
                          dir="ltr"
                          className={`tabular-nums-clean text-sm font-extrabold ${
                            isIncome ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {privacyMode
                            ? `•••• ${currencySymbol}`
                            : `${isIncome ? '+' : '-'} ${formatEGP(tx.amount, currencySymbol)}`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
