import Dexie, { type Table } from 'dexie';
import { DEFAULT_CATEGORIES, type ExpenseCategory } from '../constants/categories';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id?: number;
  type: TransactionType;
  amount: number;
  categoryId?: string;
  paymentMethod?: string;
  note: string;
  timestamp: string;
  monthKey: string;
}

export interface AppSetting {
  key: string;
  value: unknown;
}

export const SETTINGS_KEYS = {
  CARRY_OVER_ENABLED: 'carryOverEnabled',
  CATEGORIES: 'categories',
  PRIVACY_MODE: 'privacyMode',
  SAVINGS_GOAL: 'savingsGoal',
  LAST_BACKUP_AT: 'lastBackupAt',
  BACKUP_DISMISSED_MONTH: 'backupDismissedMonth',
  RECURRING_BILLS: 'recurringBills',
  DAILY_REMINDER_ENABLED: 'dailyReminderEnabled',
  CURRENCY: 'currency',
} as const;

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

  constructor() {
    super('MasroufElBeitDB');
    this.version(1).stores({
      transactions: '++id, type, categoryId, timestamp, monthKey',
      settings: 'key',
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

export async function addTransaction(input: Omit<Transaction, 'id' | 'monthKey'> & { monthKey?: string }): Promise<number> {
  const cleanAmount = Math.round(Number(input.amount) * 100) / 100;
  if (!Number.isFinite(cleanAmount) || cleanAmount <= 0) {
    throw new Error('المبلغ يجب أن يكون أكبر من صفر');
  }
  if (input.type === 'expense' && !input.categoryId) {
    throw new Error('يرجى اختيار بند المصروف');
  }

  const timestamp = input.timestamp || new Date().toISOString();
  const monthKey = input.monthKey || toMonthKeyFromIso(timestamp);

  return db.transactions.add({
    type: input.type,
    amount: cleanAmount,
    categoryId: input.type === 'expense' ? input.categoryId : undefined,
    paymentMethod: input.type === 'income' ? input.paymentMethod : undefined,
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

  await db.transactions.update(id, {
    ...updates,
    type: nextType,
    amount: nextAmount,
    timestamp: nextTimestamp,
    monthKey: nextMonthKey,
    note: (updates.note ?? existing.note).trim(),
    categoryId: nextType === 'expense' ? (updates.categoryId ?? existing.categoryId) : undefined,
    paymentMethod: nextType === 'income' ? (updates.paymentMethod ?? existing.paymentMethod) : undefined,
  });
}

export async function deleteTransaction(id: number): Promise<void> {
  await db.transactions.delete(id);
}

export async function resetMonthTransactions(monthKey: string): Promise<number> {
  return db.transactions.where('monthKey').equals(monthKey).delete();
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

export interface BackupPayload {
  app: string;
  version: number;
  exportedAt: string;
  transactions: Transaction[];
  settings: AppSetting[];
}

export async function exportBackupJson(): Promise<string> {
  const [transactions, settings] = await Promise.all([
    db.transactions.toArray(),
    db.settings.toArray(),
  ]);

  const payload: BackupPayload = {
    app: 'مصروف البيت',
    version: 1,
    exportedAt: new Date().toISOString(),
    transactions,
    settings,
  };

  return JSON.stringify(payload, null, 2);
}

export async function importBackupJson(rawText: string): Promise<{ transactionsCount: number }> {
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
  for (const item of candidate.transactions) {
    if (!item || typeof item !== 'object') continue;
    const t = item as Partial<Transaction>;
    if (t.type !== 'income' && t.type !== 'expense') continue;
    const amount = Math.round(Number(t.amount) * 100) / 100;
    if (!Number.isFinite(amount) || amount <= 0) continue;

    const timestamp =
      typeof t.timestamp === 'string' && !Number.isNaN(new Date(t.timestamp).getTime())
        ? new Date(t.timestamp).toISOString()
        : new Date().toISOString();

    const monthKey =
      typeof t.monthKey === 'string' && /^\d{4}-\d{2}$/.test(t.monthKey)
        ? t.monthKey
        : toMonthKeyFromIso(timestamp);

    if (t.type === 'expense' && typeof t.categoryId !== 'string') continue;

    sanitizedTransactions.push({
      type: t.type,
      amount,
      categoryId: t.type === 'expense' ? t.categoryId : undefined,
      paymentMethod: t.type === 'income' && typeof t.paymentMethod === 'string' ? t.paymentMethod : undefined,
      note: typeof t.note === 'string' ? t.note.trim() : '',
      timestamp,
      monthKey,
    });
  }

  const sanitizedSettings: AppSetting[] = [];
  if (Array.isArray(candidate.settings)) {
    for (const s of candidate.settings) {
      if (s && typeof s === 'object' && typeof s.key === 'string') {
        sanitizedSettings.push({ key: s.key, value: s.value });
      }
    }
  }

  await db.transaction('rw', db.transactions, db.settings, async () => {
    await db.transactions.clear();
    await db.settings.clear();
    if (sanitizedTransactions.length > 0) {
      await db.transactions.bulkAdd(sanitizedTransactions);
    }
    if (sanitizedSettings.length > 0) {
      await db.settings.bulkPut(sanitizedSettings);
    }
  });

  return { transactionsCount: sanitizedTransactions.length };
}
