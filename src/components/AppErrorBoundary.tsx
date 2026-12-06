import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Download, RotateCcw } from 'lucide-react';
import { exportBackupJson } from '../db/database';
import { shareOrDownloadFile } from '../utils/shareFile';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  exporting: boolean;
  notice: string | null;
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
    exporting: false,
    notice: null,
  };

  static getDerivedStateFromError(error: Error): Partial<AppErrorBoundaryState> {
    return {
      hasError: true,
      errorMessage: error.message || 'خطأ غير متوقع في عرض البيانات',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Masrouf ErrorBoundary caught:', error.message, info.componentStack);
  }

  private handleEmergencyBackup = async () => {
    this.setState({ exporting: true, notice: null });
    try {
      const jsonStr = await exportBackupJson({ includeReceipts: false });
      const blob = new Blob([jsonStr], {
        type: 'application/json;charset=utf-8',
      });
      await shareOrDownloadFile(
        blob,
        `masrouf-emergency-backup-${new Date().toISOString().slice(0, 10)}.json`,
        'نسخة طوارئ - مصروف البيت',
      );
      this.setState({ notice: 'تم حفظ نسخة الطوارئ بنجاح ✓' });
    } catch {
      this.setState({ notice: 'تعذر تصدير نسخة الطوارئ تلقائياً' });
    } finally {
      this.setState({ exporting: false });
    }
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        dir="rtl"
        className="flex min-h-dvh items-center justify-center bg-[#f8faf9] p-4"
      >
        <div className="w-full max-w-md rounded-3xl bg-white p-6 text-right shadow-xl ring-1 ring-rose-200">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <AlertTriangle className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-base font-extrabold text-slate-900">
                حدث خطأ غير متوقع في الشاشة
              </h1>
              <p className="text-xs text-slate-500">
                بياناتك محفوظة بأمان داخل الجهاز
              </p>
            </div>
          </div>

          <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs font-medium text-slate-700 ring-1 ring-slate-200/70">
            {this.state.errorMessage}
          </p>

          {this.state.notice && (
            <p className="mt-2.5 text-xs font-bold text-teal-800">
              {this.state.notice}
            </p>
          )}

          <div className="mt-4 space-y-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F766E] py-3 text-sm font-extrabold text-white active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>إعادة تحميل التطبيق</span>
            </button>

            <button
              type="button"
              disabled={this.state.exporting}
              onClick={() => void this.handleEmergencyBackup()}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-50 py-2.5 text-xs font-extrabold text-amber-900 ring-1 ring-amber-200 active:scale-95 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>
                {this.state.exporting
                  ? 'جارٍ تجهيز نسخة الطوارئ...'
                  : 'تصدير نسخة احتياطية طارئة (JSON)'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
