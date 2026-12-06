import { useState } from 'react';
import {
  AlertCircle,
  BellRing,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Coins,
  HelpCircle,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import type { InsightAction, SmartInsight } from '../utils/insights';

const DISMISSED_INSIGHTS_KEY = 'masrouf_dismissed_insights_v2';
const DISMISS_TTL_DAYS = 14;

interface DismissedInsightRecord {
  id: string;
  expiresAt: number;
}

function loadDismissedIds(): string[] {
  try {
    const raw = localStorage.getItem(DISMISSED_INSIGHTS_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    return parsed
      .filter(
        (x): x is DismissedInsightRecord =>
          Boolean(x) &&
          typeof x === 'object' &&
          typeof (x as DismissedInsightRecord).id === 'string' &&
          typeof (x as DismissedInsightRecord).expiresAt === 'number' &&
          (x as DismissedInsightRecord).expiresAt > now,
      )
      .map((x) => x.id);
  } catch {
    return [];
  }
}

interface SmartInsightsStripProps {
  insights: SmartInsight[];
  onAction?: (action: InsightAction) => void;
}

export function SmartInsightsStrip({
  insights,
  onAction,
}: SmartInsightsStripProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showEvidence, setShowEvidence] = useState(false);
  const [showAllExpanded, setShowAllExpanded] = useState(false);
  const [dismissedIds, setDismissedIds] = useState<string[]>(loadDismissedIds);

  const visibleInsights = insights
    .filter((i) => !dismissedIds.includes(i.id))
    .slice(0, showAllExpanded ? 10 : 3);
  const totalNonDismissed = insights.filter((i) => !dismissedIds.includes(i.id)).length;
  if (visibleInsights.length === 0) return null;

  const safeIndex = activeIndex % visibleInsights.length;
  const item = visibleInsights[safeIndex];

  const handleDismiss = (id: string) => {
    const nextIds = [...dismissedIds, id].slice(-30);
    setDismissedIds(nextIds);
    setShowEvidence(false);
    try {
      const expiresAt = Date.now() + DISMISS_TTL_DAYS * 24 * 60 * 60 * 1000;
      const existingRaw = localStorage.getItem(DISMISSED_INSIGHTS_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as DismissedInsightRecord[]) : [];
      const merged = [
        ...(Array.isArray(existing)
          ? existing.filter((x) => x && x.id !== id && x.expiresAt > Date.now())
          : []),
        { id, expiresAt },
      ].slice(-30);
      localStorage.setItem(DISMISSED_INSIGHTS_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage errors
    }
  };

  const toneStyles = {
    amber: {
      box: 'border-amber-200/90 bg-amber-50/75',
      iconBg: 'bg-amber-100 text-amber-800',
      title: 'text-amber-950',
      detail: 'text-amber-800/90',
    },
    rose: {
      box: 'border-rose-200/90 bg-rose-50/75',
      iconBg: 'bg-rose-100 text-rose-700',
      title: 'text-rose-950',
      detail: 'text-rose-800/90',
    },
    teal: {
      box: 'border-teal-200/90 bg-teal-50/75',
      iconBg: 'bg-teal-100 text-teal-800',
      title: 'text-teal-950',
      detail: 'text-teal-800/90',
    },
  }[item.tone];

  const Icon =
    item.kind === 'bill_due' || item.kind === 'recurring_candidate'
      ? BellRing
      : item.kind === 'category_spike' || item.kind === 'budget_pace'
        ? TrendingUp
        : item.kind === 'data_quality'
          ? AlertCircle
          : item.kind === 'hijri_season'
            ? CalendarHeart
            : item.kind === 'fx_stale'
              ? Coins
              : Sparkles;

  return (
    <section
      aria-label="ملاحظات ذكية"
      className={`rounded-2xl border px-3.5 py-2.5 shadow-xs transition-colors ${toneStyles.box}`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-start gap-2.5">
          <span
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${toneStyles.iconBg}`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className={`truncate text-xs font-extrabold ${toneStyles.title}`}>
              {item.title}
            </p>
            <p className={`text-[11px] leading-snug font-medium ${toneStyles.detail}`}>
              {item.detail}
            </p>

            {showEvidence && item.evidence && (
              <p className="mt-1 rounded-lg bg-white/75 px-2 py-1 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200/70">
                {item.evidence}
              </p>
            )}

            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {item.action && onAction && (
                <button
                  type="button"
                  onClick={() => onAction(item.action!)}
                  className="inline-flex items-center rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-teal-800 ring-1 ring-slate-200/80 hover:bg-white active:scale-95"
                >
                  {item.action.label}
                </button>
              )}
              {item.evidence && (
                <button
                  type="button"
                  onClick={() => setShowEvidence((prev) => !prev)}
                  className="inline-flex items-center gap-0.5 rounded-lg px-1.5 py-1 text-[10px] font-bold text-slate-600 hover:bg-white/60"
                >
                  <HelpCircle className="h-3 w-3" />
                  <span>{showEvidence ? 'إخفاء السبب' : 'ليه؟'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1">
          <button
            type="button"
            onClick={() => handleDismiss(item.id)}
            aria-label="إخفاء الملاحظة"
            className="rounded-lg p-1 text-slate-400 hover:bg-white/70 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          {totalNonDismissed > 3 && (
            <button
              type="button"
              onClick={() => setShowAllExpanded((prev) => !prev)}
              className="rounded-lg px-1.5 py-0.5 text-[10px] font-bold text-slate-500 hover:bg-white/70"
            >
              {showAllExpanded ? 'أهم ٣' : `عرض الكل (${totalNonDismissed})`}
            </button>
          )}
          {visibleInsights.length > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setShowEvidence(false);
                  setActiveIndex(
                    (prev) =>
                      (prev - 1 + visibleInsights.length) % visibleInsights.length,
                  );
                }}
                aria-label="الملاحظة السابقة"
                className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/80 text-slate-600 ring-1 ring-slate-200/70 active:scale-95"
              >
                <ChevronRight className="h-3 w-3" />
              </button>
              <span className="tabular-nums-clean min-w-[20px] text-center text-[10px] font-extrabold text-slate-600">
                {safeIndex + 1}/{visibleInsights.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setShowEvidence(false);
                  setActiveIndex((prev) => (prev + 1) % visibleInsights.length);
                }}
                aria-label="الملاحظة التالية"
                className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/80 text-slate-600 ring-1 ring-slate-200/70 active:scale-95"
              >
                <ChevronLeft className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
