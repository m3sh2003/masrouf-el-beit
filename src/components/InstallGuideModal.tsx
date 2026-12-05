import { CheckCircle2, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { useModalBehavior } from '../hooks/useModalBehavior';

interface InstallGuideModalProps {
  isOpen: boolean;
  isInstalled: boolean;
  onClose: () => void;
}

export function InstallGuideModal({
  isOpen,
  isInstalled,
  onClose,
}: InstallGuideModalProps) {
  useModalBehavior(isOpen, onClose);
  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تثبيت التطبيق على الموبايل"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up safe-bottom w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Smartphone className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                تحميل وتثبيت التطبيق على الموبايل
              </h3>
              <p className="text-xs text-slate-500">
                ليعمل كتطبيق مستقل بدون إنترنت 100%
              </p>
            </div>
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

        {isInstalled ? (
          <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-emerald-50 p-4 text-emerald-900 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
            <p className="text-sm font-bold">
              التطبيق مثبت بالفعل ويعمل بشكل محلي كامل بدون إنترنت!
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-right">
            <div className="rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-200/70">
              <p className="text-xs font-extrabold text-teal-800">
                على أندرويد (Google Chrome):
              </p>
              <ol className="mt-1.5 space-y-1 text-xs font-medium text-slate-600">
                <li className="flex items-center gap-1.5">
                  <span>1. اضغطي على قائمة المتصفح بالأعلى</span>
                  <MoreVertical className="inline h-3.5 w-3.5 text-slate-700" />
                </li>
                <li>2. اختاري <strong>"تثبيت التطبيق"</strong> أو <strong>"إضافة إلى الشاشة الرئيسية"</strong></li>
                <li>3. اضغطي <strong>"تثبيت"</strong> — وسيظهر كأيقونة تطبيق على الموبايل ويعمل بدون إنترنت.</li>
              </ol>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-200/70">
              <p className="text-xs font-extrabold text-slate-700">
                على آيفون (Safari):
              </p>
              <ol className="mt-1.5 space-y-1 text-xs font-medium text-slate-600">
                <li className="flex items-center gap-1.5">
                  <span>1. اضغطي على زر المشاركة بالأسفل</span>
                  <Share className="inline h-3.5 w-3.5 text-slate-700" />
                </li>
                <li>2. اختاري <strong>"إضافة إلى الصفحة الرئيسية"</strong> (Add to Home Screen).</li>
              </ol>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-2xl bg-[#0F766E] py-3 text-sm font-extrabold text-white active:scale-[0.98]"
        >
          فهمت
        </button>
      </div>
    </div>
  );
}
