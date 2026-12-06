import { Capacitor } from '@capacitor/core';
import { SpeechRecognition as CapacitorSpeechRecognition } from '@capacitor-community/speech-recognition';

export type SpeechEnvironment = 'capacitor' | 'web' | 'unsupported';

interface BrowserSpeechRecognitionEvent {
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
}

interface BrowserSpeechRecognitionErrorEvent {
  error?: string;
  message?: string;
}

interface BrowserSpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((e: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getWebSpeechConstructor():
  | (new () => BrowserSpeechRecognitionInstance)
  | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognitionInstance;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function getSpeechEnvironment(): SpeechEnvironment {
  if (Capacitor.isNativePlatform()) return 'capacitor';
  if (getWebSpeechConstructor()) return 'web';
  return 'unsupported';
}

export interface SpeechSessionCallbacks {
  onTranscript: (text: string, isFinal: boolean) => void;
  onError: (message: string, needsOfflineLanguagePackHint: boolean) => void;
  onEnded: () => void;
}

let activeWebRecognition: BrowserSpeechRecognitionInstance | null = null;
let capacitorListenersActive = false;

async function cleanupCapacitorListeners(): Promise<void> {
  if (!capacitorListenersActive) return;
  capacitorListenersActive = false;
  try {
    await CapacitorSpeechRecognition.removeAllListeners();
  } catch {
    // Ignore cleanup errors
  }
}

export async function startArabicSpeechRecognition(
  callbacks: SpeechSessionCallbacks,
): Promise<boolean> {
  const env = getSpeechEnvironment();

  if (env === 'unsupported') {
    callbacks.onError(
      'التعرف الصوتي غير مدعوم في هذا المتصفح — يمكنك الكتابة مباشرة بالأسفل',
      false,
    );
    return false;
  }

  if (env === 'capacitor') {
    try {
      const avail = await CapacitorSpeechRecognition.available();
      if (!avail.available) {
        callbacks.onError(
          'خدمة التعرف الصوتي غير متاحة على الجهاز حالياً. تأكدي من تفعيل خدمات Google الصوتية.',
          true,
        );
        return false;
      }

      const perm = await CapacitorSpeechRecognition.checkPermissions();
      if (perm.speechRecognition !== 'granted') {
        const req = await CapacitorSpeechRecognition.requestPermissions();
        if (req.speechRecognition !== 'granted') {
          callbacks.onError(
            'يرجى السماح بصلاحية الميكروفون للتسجيل الصوتي',
            false,
          );
          return false;
        }
      }

      await cleanupCapacitorListeners();
      capacitorListenersActive = true;

      await CapacitorSpeechRecognition.addListener('partialResults', (data) => {
        const best = data.matches?.[0];
        if (best) callbacks.onTranscript(best, false);
      });

      await CapacitorSpeechRecognition.addListener('listeningState', (data) => {
        if (data.status === 'stopped') {
          void cleanupCapacitorListeners();
          callbacks.onEnded();
        }
      });

      const res = await CapacitorSpeechRecognition.start({
        language: 'ar-EG',
        maxResults: 3,
        prompt: 'اتكلمي بالمصري... مثال: فرخة بـ 220 وطماطم بـ 55',
        partialResults: true,
        popup: false,
      });

      const finalText = res.matches?.[0];
      if (finalText) {
        callbacks.onTranscript(finalText, true);
      }
      await cleanupCapacitorListeners();
      callbacks.onEnded();
      return true;
    } catch (err) {
      await cleanupCapacitorListeners();
      const rawMsg = err instanceof Error ? err.message : String(err || '');
      const lower = rawMsg.toLowerCase();
      const isOfflineOrLang =
        lower.includes('network') ||
        lower.includes('offline') ||
        lower.includes('language') ||
        lower.includes('server') ||
        lower.includes('no match') ||
        lower.includes('recognizer');

      callbacks.onError(
        isOfflineOrLang
          ? 'تعذر التقاط الصوت — لو الجهاز أوفلاين، تأكدي من تنزيل حزمة اللغة العربية (مصر) أوفلاين من إعدادات Google.'
          : 'تعذر بدء التسجيل الصوتي — يمكنك الكتابة مباشرة بالأسفل',
        isOfflineOrLang,
      );
      callbacks.onEnded();
      return false;
    }
  }

  // Web Speech API fallback (PWA / Browser)
  const Ctor = getWebSpeechConstructor();
  if (!Ctor) return false;

  try {
    activeWebRecognition?.stop();
  } catch {
    // Ignore
  }

  const rec = new Ctor();
  rec.lang = 'ar-EG';
  rec.continuous = false;
  rec.interimResults = true;
  rec.maxAlternatives = 1;

  rec.onresult = (event) => {
    let combined = '';
    let hasFinal = false;
    for (let i = 0; i < event.results.length; i++) {
      const item = event.results[i];
      combined += `${item[0]?.transcript ?? ''} `;
      if (item.isFinal) hasFinal = true;
    }
    const clean = combined.trim();
    if (clean) {
      callbacks.onTranscript(clean, hasFinal);
    }
  };

  rec.onerror = (event) => {
    const code = (event.error || '').toLowerCase();
    const isNetwork =
      code === 'network' || code === 'language-not-supported' || code === 'service-not-allowed';
    const msg =
      code === 'not-allowed'
        ? 'يرجى السماح بصلاحية الميكروفون في المتصفح'
        : isNetwork
          ? 'التعرف الصوتي في المتصفح يحتاج اتصال بالإنترنت أو تنزيل حزمة اللغة العربية في إعدادات Google.'
          : 'لم يتم التقاط كلام واضح — حاولي مرة أخرى أو اكتبي الجملة';
    callbacks.onError(msg, isNetwork);
  };

  rec.onend = () => {
    activeWebRecognition = null;
    callbacks.onEnded();
  };

  activeWebRecognition = rec;
  try {
    rec.start();
    return true;
  } catch {
    activeWebRecognition = null;
    callbacks.onError('تعذر تشغيل الميكروفون', false);
    callbacks.onEnded();
    return false;
  }
}

export async function stopArabicSpeechRecognition(): Promise<void> {
  if (Capacitor.isNativePlatform()) {
    try {
      await CapacitorSpeechRecognition.stop();
    } catch {
      // Ignore
    }
    await cleanupCapacitorListeners();
    return;
  }
  if (activeWebRecognition) {
    try {
      activeWebRecognition.stop();
    } catch {
      // Ignore
    }
    activeWebRecognition = null;
  }
}
