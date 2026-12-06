import Dexie, { type Table } from 'dexie';
import { DEFAULT_CATEGORIES, type ExpenseCategory } from '../constants/categories';
import { SUPPORTED_CURRENCIES } from '../constants/currencies';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id?: number;
  type: TransactionType;
  amount: number;
  categoryId?: string;
  paymentMethod?: string;
  recurringBillId?: string;
  foreignAmount?: number;
  foreignCurrency?: string;
  exchangeRate?: number;
  note: string;
  timestamp: string;
  monthKey: string;
}

export interface ReceiptRecord {
  txId: number;
  blob: Blob;
  mimeType: string;
  updatedAt: string;
}

export interface AppSetting {
  key: string;
  value: unknown;
}

export const SETTINGS_KEYS = {
  CARRY_OVER_ENABLED: 'carryOverEnabled',
  CATEGORIES: 'categories',
  CATEGORY_BUDGETS: 'categoryBudgets',
  PRIVACY_MODE: 'privacyMode',
  SAVINGS_GOAL: 'savingsGoal',
  LAST_BACKUP_AT: 'lastBackupAt',
  BACKUP_DISMISSED_MONTH: 'backupDismissedMonth',
  RECURRING_BILLS: 'recurringBills',
  DAILY_REMINDER_ENABLED: 'dailyReminderEnabled',
  REMINDER_HOUR: 'reminderHour',
  CURRENCY: 'currency',
  EXCHANGE_RATES: 'exchangeRates',
  EXCHANGE_RATE_UPDATED_AT: 'exchangeRateUpdatedAt',
  CLASSIFICATION_RULES: 'classificationRules',
} as const;

export interface UserClassificationRule {
  id: string;
  keyword: string;
  categoryId: string;
}

export interface SavingsGoal {
  title: string;
  targetAmount: number;
}

export interface RecurringBill {
  id: string;
  name: string;
  categoryId: string;
  defaultAmount?: number;
}

export const DEFAULT_RECURRING_BILLS: RecurringBill[] = [
  { id: 'bill_internet', name: 'نت أرضي', categoryId: 'bills' },
  { id: 'bill_electricity', name: 'فاتورة كهرباء', categoryId: 'bills' },
  { id: 'bill_gas_water', name: 'غاز ومياه', categoryId: 'bills' },
  { id: 'bill_lessons', name: 'دروس الأولاد', categoryId: 'kids_edu' },
];

class MasroufDatabase extends Dexie {
  transactions!: Table<Transaction, number>;
  settings!: Table<AppSetting, string>;
  receipts!: Table<ReceiptRecord, number>;

  constructor() {
    super('MasroufElBeitDB');
    this.version(1).stores({
      transactions: '++id, type, categoryId, timestamp, monthKey',
      settings: 'key',
    });
    this.version(2).stores({
      transactions: '++id, type, categoryId, timestamp, monthKey, recurringBillId',
      settings: 'key',
    });
    this.version(3).stores({
      transactions: '++id, type, categoryId, timestamp, monthKey, recurringBillId',
      settings: 'key',
      receipts: 'txId',
    });
  }
}

export const db = new MasroufDatabase();

export function toMonthKeyFromIso(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function sanitizeOptionalPositive(val: unknown): number | undefined {
  if (val === undefined || val === null) return undefined;
  const num = Math.round(Number(val) * 10000) / 10000;
  return Number.isFinite(num) && num > 0 ? num : undefined;
}

export async function addTransaction(
  input: Omit<Transaction, 'id' | 'monthKey'> & { monthKey?: string },
): Promise<number> {
  const cleanAmount = Math.round(Number(input.amount) * 100) / 100;
  if (!Number.isFinite(cleanAmount) || cleanAmount <= 0) {
    throw new Error('المبلغ يجب أن يكون أكبر من صفر');
  }
  if (input.type === 'expense' && !input.categoryId) {
    throw new Error('يرجى اختيار بند المصروف');
  }

  const timestamp = input.timestamp || new Date().toISOString();
  const monthKey = input.monthKey || toMonthKeyFromIso(timestamp);
  const foreignAmount = sanitizeOptionalPositive(input.foreignAmount);
  const exchangeRate = sanitizeOptionalPositive(input.exchangeRate);
  const foreignCurrency =
    foreignAmount && exchangeRate && typeof input.foreignCurrency === 'string'
      ? input.foreignCurrency
      : undefined;

  return db.transactions.add({
    type: input.type,
    amount: cleanAmount,
    categoryId: input.type === 'expense' ? input.categoryId : undefined,
    paymentMethod: input.type === 'income' ? input.paymentMethod : undefined,
    recurringBillId:
      input.type === 'expense' && input.recurringBillId
        ? input.recurringBillId
        : undefined,
    foreignAmount: foreignCurrency ? Math.round(foreignAmount! * 100) / 100 : undefined,
    foreignCurrency,
    exchangeRate: foreignCurrency ? exchangeRate : undefined,
    note: input.note.trim(),
    timestamp,
    monthKey,
  });
}

export async function updateTransaction(
  id: number,
  updates: Partial<Omit<Transaction, 'id'>>,
): Promise<void> {
  const existing = await db.transactions.get(id);
  if (!existing) {
    throw new Error('العنصر غير موجود');
  }

  const nextType = updates.type ?? existing.type;
  const nextAmount =
    updates.amount !== undefined ? Math.round(Number(updates.amount) * 100) / 100 : existing.amount;
  if (!Number.isFinite(nextAmount) || nextAmount <= 0) {
    throw new Error('المبلغ يجب أن يكون أكبر من صفر');
  }

  const nextTimestamp = updates.timestamp ?? existing.timestamp;
  const nextMonthKey = toMonthKeyFromIso(nextTimestamp);

  const nextForeignAmount =
    'foreignAmount' in updates
      ? sanitizeOptionalPositive(updates.foreignAmount)
      : existing.foreignAmount;
  const nextExchangeRate =
    'exchangeRate' in updates
      ? sanitizeOptionalPositive(updates.exchangeRate)
      : existing.exchangeRate;
  const nextForeignCurrency =
    'foreignCurrency' in updates
      ? updates.foreignCurrency
      : existing.foreignCurrency;

  const hasValidFx =
    Boolean(nextForeignCurrency) &&
    nextForeignAmount !== undefined &&
    nextExchangeRate !== undefined;

  await db.transactions.update(id, {
    ...updates,
    type: nextType,
    amount: nextAmount,
    timestamp: nextTimestamp,
    monthKey: nextMonthKey,
    note: (updates.note ?? existing.note).trim(),
    categoryId: nextType === 'expense' ? (updates.categoryId ?? existing.categoryId) : undefined,
    paymentMethod: nextType === 'income' ? (updates.paymentMethod ?? existing.paymentMethod) : undefined,
    recurringBillId:
      nextType === 'expense'
        ? (updates.recurringBillId ?? existing.recurringBillId)
        : undefined,
    foreignAmount: hasValidFx ? Math.round(nextForeignAmount! * 100) / 100 : undefined,
    foreignCurrency: hasValidFx ? nextForeignCurrency : undefined,
    exchangeRate: hasValidFx ? nextExchangeRate : undefined,
  });
}

export async function deleteTransaction(id: number): Promise<void> {
  await db.transaction('rw', db.transactions, db.receipts, async () => {
    await db.transactions.delete(id);
    await db.receipts.delete(id);
  });
}

export async function resetMonthTransactions(monthKey: string): Promise<number> {
  return db.transaction('rw', db.transactions, db.receipts, async () => {
    const txs = await db.transactions.where('monthKey').equals(monthKey).toArray();
    const ids = txs.map((t) => t.id).filter((id): id is number => id !== undefined);
    if (ids.length > 0) {
      await db.receipts.bulkDelete(ids);
    }
    return db.transactions.where('monthKey').equals(monthKey).delete();
  });
}

export async function saveReceipt(txId: number, blob: Blob): Promise<void> {
  await db.receipts.put({
    txId,
    blob,
    mimeType: blob.type || 'image/jpeg',
    updatedAt: new Date().toISOString(),
  });
}

export async function getReceipt(txId: number): Promise<ReceiptRecord | undefined> {
  return db.receipts.get(txId);
}

export async function deleteReceipt(txId: number): Promise<void> {
  await db.receipts.delete(txId);
}

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const record = await db.settings.get(key);
  return record ? (record.value as T) : fallback;
}

export async function setSetting<T>(key: string, value: T): Promise<void> {
  await db.settings.put({ key, value });
}

export async function getStoredCategories(): Promise<ExpenseCategory[]> {
  const stored = await getSetting<ExpenseCategory[] | null>(SETTINGS_KEYS.CATEGORIES, null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    return DEFAULT_CATEGORIES;
  }
  return stored;
}

export async function saveCategories(categories: ExpenseCategory[]): Promise<void> {
  await setSetting(SETTINGS_KEYS.CATEGORIES, categories);
}

export async function resetCategoriesToDefault(): Promise<void> {
  await setSetting(SETTINGS_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
}

export async function markBackupCompleted(): Promise<void> {
  await setSetting(SETTINGS_KEYS.LAST_BACKUP_AT, new Date().toISOString());
}

export interface BackupReceiptItem {
  txIndex: number;
  dataUrl: string;
  mimeType: string;
}

export interface BackupPayload {
  app: string;
  version: number;
  exportedAt: string;
  transactions: Transaction[];
  settings: AppSetting[];
  receipts?: BackupReceiptItem[];
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  if (typeof FileReader !== 'undefined') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to encode blob'));
      reader.onload = () => resolve(String(reader.result || ''));
      reader.readAsDataURL(blob);
    });
  }
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return `data:${blob.type || 'image/jpeg'};base64,${btoa(binary)}`;
}

function dataUrlToBlob(dataUrl: string, mimeType: string): Blob | null {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx < 0) return null;
  const base64 = dataUrl.slice(commaIdx + 1);
  try {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mimeType || 'image/jpeg' });
  } catch {
    return null;
  }
}

export async function exportBackupJson(
  options: { includeReceipts?: boolean } = {},
): Promise<string> {
  const includeReceipts = options.includeReceipts !== false;
  const [transactions, settings, receipts] = await Promise.all([
    db.transactions.toArray(),
    db.settings.toArray(),
    includeReceipts ? db.receipts.toArray() : Promise.resolve<ReceiptRecord[]>([]),
  ]);

  const txIdToIndex = new Map<number, number>();
  if (receipts.length > 0) {
    transactions.forEach((tx, idx) => {
      if (tx.id !== undefined) txIdToIndex.set(tx.id, idx);
    });
  }

  const serializedReceipts: BackupReceiptItem[] = [];
  for (const r of receipts) {
    const txIndex = txIdToIndex.get(r.txId);
    if (txIndex === undefined) continue;
    const dataUrl = await blobToDataUrl(r.blob);
    if (dataUrl) {
      serializedReceipts.push({
        txIndex,
        dataUrl,
        mimeType: r.mimeType || 'image/jpeg',
      });
    }
  }

  const payload: BackupPayload = {
    app: 'مصروف البيت',
    version: 3,
    exportedAt: new Date().toISOString(),
    transactions,
    settings,
    ...(serializedReceipts.length > 0 ? { receipts: serializedReceipts } : {}),
  };

  return JSON.stringify(payload, null, 2);
}

function sanitizeNumberRecord(val: unknown): Record<string, number> | null {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return null;
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    const num = Math.round(Number(v) * 10000) / 10000;
    if (typeof k === 'string' && k.trim() && Number.isFinite(num) && num > 0) {
      out[k] = num;
    }
  }
  return out;
}

function sanitizeSetting(entry: Partial<AppSetting>): AppSetting | null {
  if (!entry || typeof entry.key !== 'string') return null;
  const { key, value } = entry;

  switch (key) {
    case SETTINGS_KEYS.CARRY_OVER_ENABLED:
    case SETTINGS_KEYS.PRIVACY_MODE:
    case SETTINGS_KEYS.DAILY_REMINDER_ENABLED:
      return typeof value === 'boolean' ? { key, value } : null;

    case SETTINGS_KEYS.CURRENCY:
      return typeof value === 'string' &&
        SUPPORTED_CURRENCIES.some((c) => c.code === value)
        ? { key, value }
        : null;

    case SETTINGS_KEYS.CATEGORY_BUDGETS:
    case SETTINGS_KEYS.EXCHANGE_RATES: {
      const clean = sanitizeNumberRecord(value);
      return clean ? { key, value: clean } : null;
    }

    case SETTINGS_KEYS.REMINDER_HOUR: {
      const h = Number(value);
      return Number.isInteger(h) && h >= 0 && h <= 23
        ? { key, value: h }
        : null;
    }

    case SETTINGS_KEYS.EXCHANGE_RATE_UPDATED_AT: {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
        if (
          typeof k === 'string' &&
          k.trim() &&
          typeof v === 'string' &&
          !Number.isNaN(new Date(v).getTime())
        ) {
          out[k] = v;
        }
      }
      return { key, value: out };
    }

    case SETTINGS_KEYS.CLASSIFICATION_RULES: {
      if (!Array.isArray(value)) return null;
      const valid = value
        .filter(
          (r): r is UserClassificationRule =>
            Boolean(r) &&
            typeof r === 'object' &&
            typeof (r as UserClassificationRule).id === 'string' &&
            typeof (r as UserClassificationRule).keyword === 'string' &&
            typeof (r as UserClassificationRule).categoryId === 'string',
        )
        .map((r) => ({
          id: r.id,
          keyword: r.keyword.trim(),
          categoryId: r.categoryId,
        }))
        .filter((r) => r.keyword.length > 0);
      return { key, value: valid };
    }

    case SETTINGS_KEYS.LAST_BACKUP_AT:
      return typeof value === 'string' && !Number.isNaN(new Date(value).getTime())
        ? { key, value }
        : null;

    case SETTINGS_KEYS.BACKUP_DISMISSED_MONTH:
      return typeof value === 'string' && /^\d{4}-\d{2}$/.test(value)
        ? { key, value }
        : null;

    case SETTINGS_KEYS.SAVINGS_GOAL: {
      if (value === null) return { key, value: null };
      if (!value || typeof value !== 'object') return null;
      const g = value as Partial<SavingsGoal>;
      const amt = Math.round(Number(g.targetAmount) * 100) / 100;
      if (typeof g.title !== 'string' || !Number.isFinite(amt) || amt <= 0) {
        return null;
      }
      return { key, value: { title: g.title.trim() || 'هدف التحويش', targetAmount: amt } };
    }

    case SETTINGS_KEYS.CATEGORIES: {
      if (!Array.isArray(value)) return null;
      const valid = value.filter(
        (c): c is ExpenseCategory =>
          Boolean(c) &&
          typeof c === 'object' &&
          typeof (c as ExpenseCategory).id === 'string' &&
          typeof (c as ExpenseCategory).name === 'string' &&
          typeof (c as ExpenseCategory).color === 'string',
      );
      return valid.length > 0 ? { key, value: valid } : null;
    }

    case SETTINGS_KEYS.RECURRING_BILLS: {
      if (!Array.isArray(value)) return null;
      const valid = value
        .filter(
          (b): b is RecurringBill =>
            Boolean(b) &&
            typeof b === 'object' &&
            typeof (b as RecurringBill).id === 'string' &&
            typeof (b as RecurringBill).name === 'string' &&
            typeof (b as RecurringBill).categoryId === 'string',
        )
        .map((b) => ({
          id: b.id,
          name: b.name.trim(),
          categoryId: b.categoryId,
          defaultAmount:
            b.defaultAmount !== undefined &&
            Number.isFinite(Number(b.defaultAmount)) &&
            Number(b.defaultAmount) > 0
              ? Math.round(Number(b.defaultAmount) * 100) / 100
              : undefined,
        }))
        .filter((b) => b.name.length > 0);
      return { key, value: valid };
    }

    default:
      return null;
  }
}

export async function importBackupJson(
  rawText: string,
): Promise<{ transactionsCount: number; skippedCount: number }> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('ملف النسخة الاحتياطية غير صالح (صيغة JSON غير صحيحة)');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('بنية الملف غير صالحة');
  }

  const candidate = parsed as Partial<BackupPayload>;
  if (!Array.isArray(candidate.transactions)) {
    throw new Error('الملف لا يحتوي على سجل عمليات صحيح');
  }

  const sanitizedTransactions: Transaction[] = [];
  const origIndexToNewIndex = new Map<number, number>();
  let skippedCount = 0;

  for (let idx = 0; idx < candidate.transactions.length; idx++) {
    const item = candidate.transactions[idx];
    if (!item || typeof item !== 'object') {
      skippedCount += 1;
      continue;
    }
    const t = item as Partial<Transaction>;
    if (t.type !== 'income' && t.type !== 'expense') {
      skippedCount += 1;
      continue;
    }
    const amount = Math.round(Number(t.amount) * 100) / 100;
    if (!Number.isFinite(amount) || amount <= 0) {
      skippedCount += 1;
      continue;
    }

    if (
      typeof t.timestamp !== 'string' ||
      Number.isNaN(new Date(t.timestamp).getTime())
    ) {
      skippedCount += 1;
      continue;
    }

    const timestamp = new Date(t.timestamp).toISOString();
    const monthKey =
      typeof t.monthKey === 'string' && /^\d{4}-\d{2}$/.test(t.monthKey)
        ? t.monthKey
        : toMonthKeyFromIso(timestamp);

    if (t.type === 'expense' && (typeof t.categoryId !== 'string' || !t.categoryId.trim())) {
      skippedCount += 1;
      continue;
    }

    const foreignAmount = sanitizeOptionalPositive(t.foreignAmount);
    const exchangeRate = sanitizeOptionalPositive(t.exchangeRate);
    const foreignCurrency =
      foreignAmount && exchangeRate && typeof t.foreignCurrency === 'string'
        ? t.foreignCurrency
        : undefined;

    const newIndex = sanitizedTransactions.length;
    origIndexToNewIndex.set(idx, newIndex);

    sanitizedTransactions.push({
      type: t.type,
      amount,
      categoryId: t.type === 'expense' ? t.categoryId : undefined,
      paymentMethod:
        t.type === 'income' && typeof t.paymentMethod === 'string'
          ? t.paymentMethod
          : undefined,
      recurringBillId:
        t.type === 'expense' &&
        typeof t.recurringBillId === 'string' &&
        t.recurringBillId.trim()
          ? t.recurringBillId.trim()
          : undefined,
      foreignAmount: foreignCurrency ? Math.round(foreignAmount! * 100) / 100 : undefined,
      foreignCurrency,
      exchangeRate: foreignCurrency ? exchangeRate : undefined,
      note: typeof t.note === 'string' ? t.note.trim() : '',
      timestamp,
      monthKey,
    });
  }

  if (candidate.transactions.length > 0 && sanitizedTransactions.length === 0) {
    throw new Error(
      'لم يتم العثور على أي عمليات صالحة في الملف — تم الإلغاء حفاظاً على بياناتك الحالية',
    );
  }

  const sanitizedSettings: AppSetting[] = [];
  if (Array.isArray(candidate.settings)) {
    for (const s of candidate.settings) {
      if (!s || typeof s !== 'object') continue;
      const clean = sanitizeSetting(s as Partial<AppSetting>);
      if (clean) sanitizedSettings.push(clean);
    }
  }

  await db.transaction('rw', db.transactions, db.settings, db.receipts, async () => {
    await db.transactions.clear();
    await db.settings.clear();
    await db.receipts.clear();

    if (sanitizedTransactions.length > 0) {
      const insertedIds = (await db.transactions.bulkAdd(sanitizedTransactions, {
        allKeys: true,
      })) as number[];

      if (Array.isArray(candidate.receipts)) {
        const receiptsToInsert: ReceiptRecord[] = [];
        const nowIso = new Date().toISOString();
        for (const r of candidate.receipts) {
          if (!r || typeof r !== 'object' || typeof r.txIndex !== 'number') continue;
          const mappedIdx = origIndexToNewIndex.get(r.txIndex);
          if (mappedIdx === undefined) continue;
          const newTxId = insertedIds[mappedIdx];
          if (newTxId === undefined || typeof r.dataUrl !== 'string') continue;
          const blob = dataUrlToBlob(r.dataUrl, r.mimeType || 'image/jpeg');
          if (blob) {
            receiptsToInsert.push({
              txId: newTxId,
              blob,
              mimeType: blob.type,
              updatedAt: nowIso,
            });
          }
        }
        if (receiptsToInsert.length > 0) {
          await db.receipts.bulkPut(receiptsToInsert);
        }
      }
    }
    if (sanitizedSettings.length > 0) {
      await db.settings.bulkPut(sanitizedSettings);
    }
  });

  return { transactionsCount: sanitizedTransactions.length, skippedCount };
}
