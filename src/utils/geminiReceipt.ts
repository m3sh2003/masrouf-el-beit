import {
  SAVINGS_CATEGORY_ID,
  type ExpenseCategory,
} from '../constants/categories';

const GEMINI_KEY_STORAGE = 'masrouf_gemini_api_key';
const GEMINI_MODEL = 'gemini-3.8-flash';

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

export function hasGeminiApiKey(): boolean {
  return getGeminiApiKey().length > 0;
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
}): Promise<ExtractedReceiptData> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error('لم يتم إضافة مفتاح Gemini API في الإعدادات');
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

  let response: Response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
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
  } catch {
    throw new Error('تعذر الاتصال بالإنترنت لقراءة الفاتورة');
  }

  if (!response.ok) {
    if (response.status === 400 || response.status === 401 || response.status === 403) {
      throw new Error('مفتاح Gemini API غير صالح أو مرفوض — تأكدي منه في الإعدادات');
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
  const note = typeof parsed.note === 'string' ? parsed.note.trim() : '';
  const rawCat = typeof parsed.categoryId === 'string' ? parsed.categoryId.trim() : '';
  const categoryId = validCategories.some((c) => c.id === rawCat) ? rawCat : null;

  return { amount, note, categoryId };
}
