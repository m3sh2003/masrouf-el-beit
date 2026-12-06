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
      'التعرف الصوتي غير مدعوم في هذا المتصفح — يمكنك استخدام ميكروفون لوحة المفاتيح أو الكتابة مباشرة',
      false,
    );
    return false;
  }

  if (env === 'capacitor') {
    try {
      const perm = await CapacitorSpeechRecognition.checkPermissions();
      if (perm.speechRecognition !== 'granted') {
        const req = await CapacitorSpeechRecognition.requestPermissions();
        if (req.speechRecognition !== 'granted') {
          callbacks.onError(
            'يرجى السماح بصلاحية الميكروفون للتسجيل الصوتي',
            false,
          );
          callbacks.onEnded();
          return false;
        }
      }

      await cleanupCapacitorListeners();

      // Primary path on Android: system RecognizerIntent popup (routes directly to Google Voice UI
      // instead of OEM stub RecognitionService services, and resolves matches cleanly).
      try {
        const res = await CapacitorSpeechRecognition.start({
          language: 'ar-EG',
          maxResults: 3,
          prompt: 'اتكلمي بالمصري... مثال: فرخة بـ 220 وطماطم بـ 55',
          partialResults: false,
          popup: true,
        });

        const finalText = res?.matches?.[0]?.trim();
        if (finalText) {
          callbacks.onTranscript(finalText, true);
        }
        callbacks.onEnded();
        return true;
      } catch (popupErr) {
        const popupMsg =
          popupErr instanceof Error ? popupErr.message : String(popupErr || '');
        const trimmed = popupMsg.trim();
        // Activity.RESULT_CANCELED === 0 -> user closed the voice popup intentionally
        if (trimmed === '0' || trimmed.toLowerCase().includes('cancel')) {
          callbacks.onEnded();
          return false;
        }

        // Fallback to headless RecognitionService (only if popup intent failed to launch)
        const avail = await CapacitorSpeechRecognition.available();
        if (!avail.available) {
          throw popupErr;
        }
        const fallbackRes = await CapacitorSpeechRecognition.start({
          language: 'ar-EG',
          maxResults: 3,
          partialResults: false,
          popup: false,
        });
        const fallbackText = fallbackRes?.matches?.[0]?.trim();
        if (fallbackText) {
          callbacks.onTranscript(fallbackText, true);
        }
        callbacks.onEnded();
        return true;
      }
    } catch (err) {
      await cleanupCapacitorListeners();
      const rawMsg = err instanceof Error ? err.message : String(err || '');
      const lower = rawMsg.toLowerCase();

      if (lower.includes('permission')) {
        callbacks.onError(
          'يرجى تفعيل إذن الميكروفون للتطبيق من إعدادات الهاتف',
          false,
        );
        callbacks.onEnded();
        return false;
      }

      const isOfflineOrLang =
        lower.includes('network') ||
        lower.includes('offline') ||
        lower.includes('language') ||
        lower.includes('server') ||
        lower.includes('no match') ||
        lower.includes('no speech') ||
        lower.includes('not available') ||
        lower.includes('recognizer');

      callbacks.onError(
        lower.includes('no speech') || lower.includes('no match')
          ? 'لم يتم التقاط كلام واضح — اضغطي على الميكروفون وتكلمي بوضوح'
          : isOfflineOrLang
            ? 'تعذر الاتصال بمحرك الصوت — تأكدي من تنزيل «العربية (مصر)» في التعرف على الكلام على الجهاز أو الاتصال بالإنترنت'
            : `تعذر تشغيل التسجيل الصوتي (${rawMsg || 'خطأ غير معروف'}) — يمكنك استخدام ميكروفون الكيبورد`,
        isOfflineOrLang,
      );
      callbacks.onEnded();
      return false;
    }
  }

  // Web Speech API fallback (PWA / Browser)
  if (typeof window !== 'undefined' && !window.isSecureContext) {
    callbacks.onError(
      'ميكروفون المتصفح يعمل فقط على رابط آمن (HTTPS أو localhost) — يمكنك استخدام ميكروفون الكيبورد',
      false,
    );
    callbacks.onEnded();
    return false;
  }

  const Ctor = getWebSpeechConstructor();
  if (!Ctor) {
    callbacks.onEnded();
    return false;
  }

  // Ensure browser mic permission prompt is triggered cleanly before starting Web Speech
  if (navigator.mediaDevices?.getUserMedia) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
    } catch {
      callbacks.onError(
        'تم رفض إذن الميكروفون في المتصفح — اسمحي للموقع باستخدام الميكروفون من إعدادات المتصفح',
        false,
      );
      callbacks.onEnded();
      return false;
    }
  }

  try {
    activeWebRecognition?.stop();
  } catch {
    // Ignore
  }

  const rec = new Ctor();
  rec.lang = 'ar-EG';
  rec.continuous = false;
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  let receivedResult = false;

  rec.onresult = (event) => {
    let combined = '';
    for (let i = 0; i < event.results.length; i++) {
      const item = event.results[i];
      combined += `${item[0]?.transcript ?? ''} `;
    }
    const clean = combined.trim();
    if (clean) {
      receivedResult = true;
      callbacks.onTranscript(clean, true);
    }
  };

  rec.onerror = (event) => {
    const code = (event.error || '').toLowerCase();
    if (code === 'aborted' && receivedResult) return;

    const isNetwork =
      code === 'network' ||
      code === 'language-not-supported' ||
      code === 'service-not-allowed';

    const msg =
      code === 'not-allowed'
        ? 'يرجى السماح بصلاحية الميكروفون في المتصفح (من أيقونة القفل بجانب الرابط)'
        : code === 'audio-capture'
          ? 'تعذر الوصول للميكروفون — تأكدي أن لا يوجد تطبيق آخر يستخدمه'
          : code === 'no-speech'
            ? 'لم يتم سماع صوت — اضغطي وتكلمي مباشرة بعد ظهور المؤشر'
            : isNetwork
              ? 'التعرف الصوتي في المتصفح يتطلب اتصالاً بالإنترنت (أو استخدمي ميكروفون لوحة المفاتيح أو نسخة الـ APK الأوفلاين)'
              : `تعذر التعرف الصوتي في المتصفح (${code || 'error'}) — يمكنك استخدام ميكروفون الكيبورد`;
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
  } catch (err) {
    activeWebRecognition = null;
    const msg = err instanceof Error ? err.message : '';
    callbacks.onError(
      `تعذر تشغيل الميكروفون في المتصفح${msg ? ` (${msg})` : ''} — يمكنك استخدام ميكروفون الكيبورد`,
      false,
    );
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
