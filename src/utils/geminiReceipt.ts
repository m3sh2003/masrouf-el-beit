import {
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';

const GEMINI_KEY_STORAGE = 'masrouf_gemini_api_key';
const GEMINI_MODEL_STORAGE = 'masrouf_gemini_model';
export const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

export const GEMINI_MODEL_OPTIONS = [
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (الافتراضي الأحدث)' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (خفيف وسريع)' },
] as const;

const ALLOWED_GEMINI_MODELS = new Set<string>(
  GEMINI_MODEL_OPTIONS.map((m) => m.id),
);

const REQUEST_TIMEOUT_MS = 25000;
const MAX_NOTE_LENGTH = 120;

export function getGeminiApiKey(): string {
  try {
    return (localStorage.getItem(GEMINI_KEY_STORAGE) ?? '').trim();
  } catch {
    return '';
  }
}

export function setGeminiApiKey(rawKey: string): void {
  try {
    const clean = rawKey.trim();
    if (!clean) {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    } else {
      localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getGeminiModel(): string {
  try {
    const stored = (localStorage.getItem(GEMINI_MODEL_STORAGE) ?? '').trim();
    return ALLOWED_GEMINI_MODELS.has(stored) ? stored : DEFAULT_GEMINI_MODEL;
  } catch {
    return DEFAULT_GEMINI_MODEL;
  }
}

export function setGeminiModel(modelId: string): void {
  try {
    const clean = modelId.trim();
    if (ALLOWED_GEMINI_MODELS.has(clean)) {
      localStorage.setItem(GEMINI_MODEL_STORAGE, clean);
    }
  } catch {
    // Ignore storage errors
  }
}

export function hasGeminiApiKey(): boolean {
  return getGeminiApiKey().length > 0;
}

export async function testGeminiApiKey(
  rawKey: string,
  modelId = getGeminiModel(),
): Promise<{ ok: boolean; message: string }> {
  const apiKey = rawKey.trim();
  if (!apiKey) {
    return { ok: false, message: 'اكتبي مفتاح Gemini API أولاً' };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}`,
      {
        method: 'GET',
        headers: { 'x-goog-api-key': apiKey },
        signal: controller.signal,
      },
    );
    if (res.ok) {
      return { ok: true, message: `المفتاح صالح ومتصل بـ ${modelId} ✓` };
    }
    if (res.status === 400 || res.status === 401 || res.status === 403) {
      return { ok: false, message: 'المفتاح غير صالح أو مرفوض' };
    }
    if (res.status === 404) {
      return {
        ok: false,
        message: `النموذج ${modelId} غير متاح لهذا المفتاح — جربي اختيار نموذج آخر`,
      };
    }
    return { ok: false, message: `تعذر التحقق (${res.status})` };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { ok: false, message: 'انتهت مهلة التحقق من المفتاح' };
    }
    return { ok: false, message: 'تعذر الاتصال بالإنترنت للتحقق من المفتاح' };
  } finally {
    clearTimeout(timeout);
  }
}

async function blobToBase64(blob: Blob): Promise<string> {
  if (typeof FileReader !== 'undefined') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('تعذر قراءة صورة الفاتورة'));
      reader.onload = () => {
        const res = String(reader.result || '');
        const comma = res.indexOf(',');
        resolve(comma >= 0 ? res.slice(comma + 1) : res);
      };
      reader.readAsDataURL(blob);
    });
  }
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

export interface ExtractedReceiptData {
  amount: number | null;
  note: string;
  categoryId: string | null;
}

export async function extractReceiptWithGemini(params: {
  blob: Blob;
  categories: ExpenseCategory[];
  currencySymbol: string;
  signal?: AbortSignal;
}): Promise<ExtractedReceiptData> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error('لم يتم إضافة مفتاح Gemini API في الإعدادات');
  }
  if (params.blob.size > 4 * 1024 * 1024) {
    throw new Error('حجم صورة الفاتورة كبير جداً للإرسال');
  }

  const validCategories = params.categories.filter(
    (c) => c.id !== SAVINGS_CATEGORY_ID,
  );
  const categoriesListText = validCategories
    .map((c) => `- "${c.id}": ${c.name} (${c.subtitle})`)
    .join('\n');

  const base64Data = await blobToBase64(params.blob);
  const mimeType = params.blob.type || 'image/jpeg';

  const prompt = [
    'أنت مساعد لاستخراج بيانات فواتير المصروفات المنزلية.',
    `اقرأ صورة الفاتورة واستخرج الإجمالي النهائي المدفوع (بـ ${params.currencySymbol} أو عملة الفاتورة)، واسم المكان أو وصف مختصر جداً بالعربية المصرية (3 إلى 6 كلمات)، وأقرب categoryId من القائمة التالية:`,
    categoriesListText,
    'أرجع JSON فقط بهذا الشكل الدقيق: {"amount": number, "note": string, "categoryId": string}',
  ].join('\n\n');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const abortFromCaller = () => controller.abort();
  params.signal?.addEventListener('abort', abortFromCaller, { once: true });

  const modelId = getGeminiModel();
  let response: Response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType,
                    data: base64Data,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.1,
          },
        }),
      },
    );
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('انتهت مهلة الاتصال بخدمة قراءة الفواتير — حاولي مرة أخرى');
    }
    throw new Error('تعذر الاتصال بالإنترنت لقراءة الفاتورة');
  } finally {
    clearTimeout(timeoutId);
    params.signal?.removeEventListener('abort', abortFromCaller);
  }

  if (!response.ok) {
    if (response.status === 400 || response.status === 401 || response.status === 403) {
      throw new Error('مفتاح Gemini API غير صالح أو مرفوض — تأكدي منه في الإعدادات');
    }
    if (response.status === 404) {
      throw new Error(`نموذج ${modelId} غير متاح — يمكنك تغييره من الإعدادات`);
    }
    if (response.status === 429) {
      throw new Error('تم تجاوز حد الاستخدام المجاني مؤقتاً — حاولي بعد قليل');
    }
    throw new Error(`فشل الاتصال بخدمة قراءة الفواتير (${response.status})`);
  }

  const payload = (await response.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
  };

  const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  if (!rawText) {
    throw new Error('لم يتمكن النموذج من قراءة الفاتورة');
  }

  let parsed: { amount?: unknown; note?: unknown; categoryId?: unknown };
  try {
    const cleaned = rawText
      .replace(/^```json\s*/i, '')
      .replace(/```$/i, '')
      .trim();
    parsed = JSON.parse(cleaned) as typeof parsed;
  } catch {
    throw new Error('تعذر تحليل استجابة الفاتورة');
  }

  const amtNum = Math.round(Number(parsed.amount) * 100) / 100;
  const amount = Number.isFinite(amtNum) && amtNum > 0 ? amtNum : null;
  const note =
    typeof parsed.note === 'string'
      ? parsed.note.trim().slice(0, MAX_NOTE_LENGTH)
      : '';
  const rawCat = typeof parsed.categoryId === 'string' ? parsed.categoryId.trim() : '';
  const categoryId = validCategories.some((c) => c.id === rawCat) ? rawCat : null;

  return { amount, note, categoryId };
}
