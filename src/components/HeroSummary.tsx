import { ArrowDownLeft, ArrowUpRight, Eye, EyeOff, RefreshCw, TrendingDown } from 'lucide-react';
import { formatEGP } from '../utils/format';

interface HeroSummaryProps {
  monthIncome: number;
  carriedOver: number;
  carryOverEnabled: boolean;
  totalSpent: number;
  todaySpent: number;
  prevMonthSpent: number;
  monthSavingsAdded: number;
  monthSavingsWithdrawn: number;
  isCurrentMonth: boolean;
  remaining: number;
  dailyAverage: number;
  privacyMode: boolean;
  currencySymbol: string;
  onTogglePrivacy: () => void;
}

export function HeroSummary({
  monthIncome,
  carriedOver,
  carryOverEnabled,
  totalSpent,
  todaySpent,
  prevMonthSpent,
  monthSavingsAdded,
  monthSavingsWithdrawn,
  isCurrentMonth,
  remaining,
  dailyAverage,
  privacyMode,
  currencySymbol,
  onTogglePrivacy,
}: HeroSummaryProps) {
  const mask = (amount: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amount, currencySymbol);

  const totalAvailable =
    monthIncome + (carryOverEnabled ? carriedOver : 0) + monthSavingsWithdrawn;
  const spendableBudget = Math.max(0, totalAvailable - monthSavingsAdded);
  const rawPercent =
    spendableBudget > 0
      ? (totalSpent / spendableBudget) * 100
      : totalSpent > 0
        ? 100
        : 0;
  const clampedPercent = Math.min(100, Math.max(0, rawPercent));
  const displayPercent = Math.round(rawPercent);

  const isEmpty = totalAvailable === 0 && totalSpent === 0 && monthSavingsAdded === 0;
  const isDeficit = remaining < 0;

  let statusLevel: 'neutral' | 'safe' | 'warn' | 'danger' = 'safe';
  if (isEmpty) {
    statusLevel = 'neutral';
  } else if (isDeficit || rawPercent > 90) {
    statusLevel = 'danger';
  } else if (rawPercent >= 70) {
    statusLevel = 'warn';
  }

  const statusStyles = {
    neutral: {
      badgeBg: 'bg-teal-50 text-teal-800 border-teal-200/70',
      dot: 'bg-teal-500',
      label: 'جاهز لتسجيل الشهر',
      bar: 'bg-teal-500',
      balanceText: 'text-slate-900',
    },
    safe: {
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
      dot: 'bg-emerald-500',
      label: 'الوضع مطمئن',
      bar: 'bg-emerald-500',
      balanceText: 'text-emerald-700',
    },
    warn: {
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200/80',
      dot: 'bg-amber-500',
      label: 'انتبهي للمصروف',
      bar: 'bg-amber-500',
      balanceText: 'text-amber-700',
    },
    danger: {
      badgeBg: 'bg-rose-50 text-rose-800 border-rose-200/80',
      dot: 'bg-rose-500',
      label: isDeficit ? 'تجاوز الميزانية' : 'اقتربتي من النفاد',
      bar: 'bg-rose-500',
      balanceText: 'text-rose-600',
    },
  }[statusLevel];

  const diffSpent = totalSpent - prevMonthSpent;
  const showPrevComparison = totalSpent > 0 && prevMonthSpent > 0;

  return (
    <section
      aria-label="ملخص الرصيد الشهري"
      className="relative overflow-hidden rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgb(15,118,110,0.08)] ring-1 ring-teal-900/5"
    >
      {/* Subtle decorative corner glow */}
      <div className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full bg-teal-50/80 blur-2xl" />

      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-500">
              المتبقي معاكي حالياً
            </span>
            <button
              type="button"
              onClick={onTogglePrivacy}
              aria-label={privacyMode ? 'إظهار الأرقام' : 'إخفاء الأرقام للخصوصية'}
              title={privacyMode ? 'إظهار الأرقام' : 'إخفاء الأرقام'}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 active:scale-95"
            >
              {privacyMode ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyles.badgeBg}`}
          >
            <span className={`h-2 w-2 rounded-full ${statusStyles.dot}`} />
            {statusStyles.label}
          </span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <p
            dir="ltr"
            className={`tabular-nums-clean text-4xl font-extrabold tracking-tight sm:text-[2.6rem] ${statusStyles.balanceText}`}
          >
            {privacyMode
              ? `•••• ${currencySymbol}`
              : remaining < 0
                ? `- ${formatEGP(Math.abs(remaining), currencySymbol)}`
                : formatEGP(remaining, currencySymbol)}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>نسبة المصروف من المتاح</span>
            <span className="tabular-nums-clean font-bold text-slate-700">
              {isEmpty ? '0%' : `${displayPercent}%`}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${statusStyles.bar}`}
              style={{ width: `${clampedPercent}%` }}
            />
          </div>
        </div>

        {/* Two Side-by-Side Stat Pills */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {/* Total Received */}
          <div className="rounded-2xl bg-emerald-50/75 p-3 ring-1 ring-emerald-900/5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <ArrowDownLeft className="h-3.5 w-3.5" />
              </span>
              <span className="truncate">إجمالي المستلم</span>
            </div>
            <p className="tabular-nums-clean mt-1.5 text-lg font-extrabold text-emerald-900">
              {mask(monthIncome)}
            </p>
            <div className="mt-1 flex flex-col gap-0.5 text-[11px] font-medium text-emerald-700/90">
              {carryOverEnabled && carriedOver !== 0 ? (
                <div className="inline-flex items-center gap-1 self-start rounded-md bg-white/80 px-1.5 py-0.5 font-semibold text-teal-800">
                  <RefreshCw className="h-2.5 w-2.5" />
                  <span>
                    مرحل:{' '}
                    {privacyMode
                      ? '••••'
                      : carriedOver > 0
                        ? `+${formatEGP(carriedOver, currencySymbol)}`
                        : formatEGP(carriedOver, currencySymbol)}
                  </span>
                </div>
              ) : (
                <span className="truncate">
                  الميزانية المتاحة: {mask(spendableBudget)}
                </span>
              )}
              {monthSavingsWithdrawn > 0 && (
                <span className="truncate font-semibold text-blue-700">
                  مسحوب من التحويش: +{mask(monthSavingsWithdrawn)}
                </span>
              )}
              {monthSavingsAdded > 0 && (
                <span className="truncate font-semibold text-teal-800">
                  محجوز للتحويش: {mask(monthSavingsAdded)}
                </span>
              )}
            </div>
          </div>

          {/* Total Spent */}
          <div className="rounded-2xl bg-rose-50/75 p-3 ring-1 ring-rose-900/5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-rose-700">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
              <span className="truncate">إجمالي اللي اتصرف</span>
            </div>
            <p className="tabular-nums-clean mt-1.5 text-lg font-extrabold text-rose-900">
              {mask(totalSpent)}
            </p>
            <div className="mt-1 flex flex-col gap-0.5 text-[11px] font-medium text-rose-700/90">
              {isCurrentMonth && (
                <span className="truncate">
                  النهارده: <strong className="tabular-nums-clean">{mask(todaySpent)}</strong>
                </span>
              )}
              <div className="flex items-center gap-1">
                <TrendingDown className="h-3 w-3 shrink-0" />
                <span className="truncate">
                  متوسط اليوم: <strong className="tabular-nums-clean">{mask(dailyAverage)}</strong>
                </span>
              </div>
              {showPrevComparison && (
                <span
                  className={`truncate font-semibold ${
                    diffSpent < 0
                      ? 'text-emerald-700'
                      : diffSpent > 0
                        ? 'text-rose-700'
                        : 'text-slate-600'
                  }`}
                >
                  {diffSpent < 0
                    ? `أقل بـ ${mask(Math.abs(diffSpent))} ${isCurrentMonth ? 'عن نفس الفترة السابقة' : 'عن الشهر السابق'}`
                    : diffSpent > 0
                      ? `أعلى بـ ${mask(diffSpent)} ${isCurrentMonth ? 'عن نفس الفترة السابقة' : 'عن الشهر السابق'}`
                      : isCurrentMonth
                        ? 'نفس صرف نفس الفترة السابقة'
                        : 'نفس صرف الشهر السابق'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
