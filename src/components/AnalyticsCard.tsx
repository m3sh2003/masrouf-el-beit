import { PieChart, X } from 'lucide-react';
import { getCategoryIcon } from '../constants/categories';
import { formatEGP, type CategorySummaryRow } from '../utils/format';

interface AnalyticsCardProps {
  breakdown: CategorySummaryRow[];
  totalSpent: number;
  selectedCategoryId: string | null;
  privacyMode: boolean;
  currencySymbol: string;
  categoryBudgets: Record<string, number>;
  onSelectCategory: (categoryId: string | null) => void;
}

export function AnalyticsCard({
  breakdown,
  totalSpent,
  selectedCategoryId,
  privacyMode,
  currencySymbol,
  categoryBudgets,
  onSelectCategory,
}: AnalyticsCardProps) {
  if (totalSpent <= 0 || breakdown.length === 0) {
    return (
      <section
        aria-label="تحليل مصاريف الشهر"
        className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <PieChart className="h-4 w-4" />
          </div>
          <h2 className="text-base font-bold text-slate-900">تحليل مصاريف الشهر</h2>
        </div>
        <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center">
          <p className="text-sm font-semibold text-slate-600">
            مفيش مصروفات متسجلة في الشهر ده لسه
          </p>
          <p className="mt-1 text-xs text-slate-400">
            أول ما تسجلي أي مصروف هيظهرلك هنا رسم بياني وتوزيع النسب لكل بند
          </p>
        </div>
      </section>
    );
  }

  const size = 168;
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const segments = breakdown.map((row) => {
    const fraction = totalSpent > 0 ? row.total / totalSpent : 0;
    const dashLength = Math.max(0, fraction * circumference);
    const gap = breakdown.length > 1 ? Math.min(3, dashLength * 0.25) : 0;
    const visibleLength = Math.max(0, dashLength - gap);
    const segment = {
      row,
      dashArray: `${visibleLength} ${circumference - visibleLength}`,
      dashOffset: -cumulativeOffset,
    };
    cumulativeOffset += dashLength;
    return segment;
  });

  const mask = (amt: number) =>
    privacyMode ? `•••• ${currencySymbol}` : formatEGP(amt, currencySymbol);

  return (
    <section
      aria-label="تحليل مصاريف الشهر"
      className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <PieChart className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">تحليل مصاريف الشهر</h2>
            <p className="text-[11px] text-slate-500">اضغطي على أي بند لتصفية السجل</p>
          </div>
        </div>

        {selectedCategoryId && (
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 ring-1 ring-teal-200 active:scale-95"
          >
            <span>عرض الكل</span>
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Centered Donut Chart */}
      <div className="mt-4 flex justify-center">
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90 overflow-visible"
            role="img"
            aria-label="رسم بياني لتوزيع المصاريف"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#F1F5F9"
              strokeWidth={strokeWidth}
            />
            {segments.map(({ row, dashArray, dashOffset }) => {
              const isSelected = selectedCategoryId === row.category.id;
              const isDimmed = selectedCategoryId !== null && !isSelected;
              return (
                <circle
                  key={row.category.id}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={row.category.color}
                  strokeWidth={isSelected ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={dashArray}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="butt"
                  className="cursor-pointer transition-all duration-300"
                  style={{ opacity: isDimmed ? 0.3 : 1 }}
                  onClick={() =>
                    onSelectCategory(isSelected ? null : row.category.id)
                  }
                />
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <span className="text-[11px] font-semibold text-slate-500">إجمالي المصروف</span>
            <span className="tabular-nums-clean mt-0.5 text-base font-extrabold text-slate-900">
              {mask(totalSpent)}
            </span>
          </div>
        </div>
      </div>

      {/* Category Breakdown List (Highest to Lowest) */}
      <div className="mt-5 space-y-2.5">
        {breakdown.map((row) => {
          const Icon = getCategoryIcon(row.category.icon);
          const isSelected = selectedCategoryId === row.category.id;
          const pctString = row.percentage.toFixed(1);
          const budgetCap = categoryBudgets[row.category.id] ?? 0;
          const hasCap = budgetCap > 0;
          const capRatio = hasCap ? (row.total / budgetCap) * 100 : 0;
          const isOverCap = hasCap && row.total > budgetCap;
          const isNearCap = hasCap && !isOverCap && capRatio >= 80;

          return (
            <button
              key={row.category.id}
              type="button"
              onClick={() => onSelectCategory(isSelected ? null : row.category.id)}
              className={`w-full rounded-2xl p-2.5 text-right transition-all active:scale-[0.99] ${
                isSelected
                  ? 'bg-teal-50/70 ring-2 ring-teal-600'
                  : 'bg-slate-50/70 hover:bg-slate-100/70 ring-1 ring-slate-200/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: row.category.softBg,
                      color: row.category.textColor,
                    }}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {row.category.name}
                      </p>
                      {isOverCap && (
                        <span className="rounded-md bg-rose-100 px-1.5 py-0.5 text-[10px] font-extrabold text-rose-700">
                          تجاوز السقف
                        </span>
                      )}
                      {isNearCap && (
                        <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                          اقترب من السقف
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {row.count} {row.count === 1 ? 'عملية' : 'عمليات'}
                      {hasCap && (
                        <span className="mr-1.5 font-semibold text-slate-500">
                          • السقف: {mask(budgetCap)}
                          {!privacyMode && ` • ${Math.round(capRatio)}%`}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-left">
                  <p className="tabular-nums-clean text-sm font-extrabold text-slate-900">
                    {mask(row.total)}
                  </p>
                  <p
                    className="tabular-nums-clean text-xs font-bold"
                    style={{ color: row.category.textColor }}
                  >
                    {pctString}%
                  </p>
                </div>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.max(2, hasCap ? capRatio : row.percentage))}%`,
                    backgroundColor: isOverCap
                      ? '#E11D48'
                      : isNearCap
                        ? '#F59E0B'
                        : row.category.color,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
