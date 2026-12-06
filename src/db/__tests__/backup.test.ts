import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  addTransaction,
  db,
  deleteTransaction,
  exportBackupJson,
  getReceipt,
  importBackupJson,
  saveReceipt,
  SETTINGS_KEYS,
  setSetting,
} from '../database';

describe('Dexie backup export & strict import validation', () => {
  beforeEach(async () => {
    await db.transactions.clear();
    await db.settings.clear();
    await db.receipts.clear();
  });

  it('exports and restores transactions with recurringBillId, FX conversion, receipts, and valid settings', async () => {
    await addTransaction({
      type: 'income',
      amount: 13500,
      foreignAmount: 1000,
      foreignCurrency: 'SAR',
      exchangeRate: 13.5,
      paymentMethod: 'تحويل بنكي',
      note: 'تحويل من السعودية',
      timestamp: '2026-12-01T09:00:00.000Z',
    });
    const expenseId = await addTransaction({
      type: 'expense',
      amount: 250,
      categoryId: 'bills',
      recurringBillId: 'bill_internet',
      note: 'نت أرضي',
      timestamp: '2026-12-02T14:00:00.000Z',
    });
    await saveReceipt(expenseId, new Blob(['fake-jpeg-bytes'], { type: 'image/jpeg' }));
    await setSetting(SETTINGS_KEYS.CURRENCY, 'EGP');
    await setSetting(SETTINGS_KEYS.CARRY_OVER_ENABLED, true);
    await setSetting(SETTINGS_KEYS.CATEGORY_BUDGETS, { veg_fruit: 1500 });
    await setSetting(SETTINGS_KEYS.EXCHANGE_RATES, { 'SAR->EGP': 13.5 });
    await setSetting(SETTINGS_KEYS.REMINDER_HOUR, 20);
    await setSetting(SETTINGS_KEYS.CLASSIFICATION_RULES, [
      { id: 'rule_1', keyword: 'كارفور', categoryId: 'groceries' },
    ]);

    const exportedLight = await exportBackupJson({ includeReceipts: false });
    const parsedLight = JSON.parse(exportedLight) as { receipts?: unknown[] };
    expect(parsedLight.receipts).toBeUndefined();

    const exported = await exportBackupJson();

    await db.transactions.clear();
    await db.settings.clear();
    await db.receipts.clear();

    const result = await importBackupJson(exported);
    expect(result).toEqual({ transactionsCount: 2, skippedCount: 0 });

    const txs = await db.transactions.toArray();
    expect(txs).toHaveLength(2);
    const restoredIncome = txs.find((t) => t.type === 'income');
    expect(restoredIncome?.foreignAmount).toBe(1000);
    expect(restoredIncome?.foreignCurrency).toBe('SAR');
    expect(restoredIncome?.exchangeRate).toBe(13.5);

    const restoredExpense = txs.find((t) => t.type === 'expense');
    expect(restoredExpense?.recurringBillId).toBe('bill_internet');
    expect(restoredExpense?.id).toBeDefined();
    const restoredReceipt = await getReceipt(restoredExpense!.id!);
    expect(restoredReceipt).toBeDefined();

    const budgets = await db.settings.get(SETTINGS_KEYS.CATEGORY_BUDGETS);
    expect(budgets?.value).toEqual({ veg_fruit: 1500 });
    const reminderHour = await db.settings.get(SETTINGS_KEYS.REMINDER_HOUR);
    expect(reminderHour?.value).toBe(20);
    const rules = await db.settings.get(SETTINGS_KEYS.CLASSIFICATION_RULES);
    expect(rules?.value).toEqual([
      { id: 'rule_1', keyword: 'كارفور', categoryId: 'groceries' },
    ]);

    await deleteTransaction(restoredExpense!.id!);
    expect(await getReceipt(restoredExpense!.id!)).toBeUndefined();
  });

  it('rejects completely corrupt backups without wiping existing data', async () => {
    await addTransaction({
      type: 'expense',
      amount: 100,
      categoryId: 'bakery',
      note: 'عيش',
      timestamp: '2026-12-05T08:00:00.000Z',
    });

    const corruptBackup = JSON.stringify({
      transactions: [
        { type: 'expense', amount: -50, categoryId: 'bakery', timestamp: '2026-12-05T08:00:00.000Z' },
        { type: 'unknown', amount: 100, timestamp: 'bad-date' },
      ],
    });

    await expect(importBackupJson(corruptBackup)).rejects.toThrow();

    const remainingTxs = await db.transactions.toArray();
    expect(remainingTxs).toHaveLength(1);
    expect(remainingTxs[0].note).toBe('عيش');
  });

  it('skips invalid rows and invalid settings while importing valid ones', async () => {
    const mixedBackup = JSON.stringify({
      transactions: [
        {
          type: 'expense',
          amount: 120,
          categoryId: 'veg_fruit',
          note: 'طماطم',
          timestamp: '2026-12-05T10:00:00.000Z',
        },
        {
          type: 'expense',
          amount: 0,
          categoryId: 'veg_fruit',
          timestamp: '2026-12-05T10:00:00.000Z',
        },
      ],
      settings: [
        { key: SETTINGS_KEYS.CURRENCY, value: 'INVALID_CODE' },
        { key: SETTINGS_KEYS.PRIVACY_MODE, value: true },
      ],
    });

    const res = await importBackupJson(mixedBackup);
    expect(res).toEqual({ transactionsCount: 1, skippedCount: 1 });

    const privacy = await db.settings.get(SETTINGS_KEYS.PRIVACY_MODE);
    const currency = await db.settings.get(SETTINGS_KEYS.CURRENCY);
    expect(privacy?.value).toBe(true);
    expect(currency).toBeUndefined();
  });

  it('derives monthKey strictly from timestamp and strips invalid foreignCurrency or corrupt category palettes', async () => {
    const tamperedBackup = JSON.stringify({
      transactions: [
        {
          type: 'expense',
          amount: 200,
          categoryId: 'groceries',
          foreignAmount: 10,
          foreignCurrency: 'XYZ_FAKE',
          exchangeRate: 50,
          note: 'تجربة',
          timestamp: '2026-11-15T12:00:00.000Z',
          monthKey: '2026-19',
        },
      ],
      settings: [
        {
          key: SETTINGS_KEYS.CATEGORIES,
          value: [
            {
              id: 'groceries',
              name: 'بقالة',
              color: 'javascript:alert(1)',
              icon: 'not_a_real_icon',
            },
          ],
        },
      ],
    });

    await importBackupJson(tamperedBackup);
    const txs = await db.transactions.toArray();
    expect(txs).toHaveLength(1);
    expect(txs[0].monthKey).toBe('2026-11');
    expect(txs[0].foreignCurrency).toBeUndefined();

    const cats = await db.settings.get(SETTINGS_KEYS.CATEGORIES);
    const val = cats?.value as Array<{ id: string; color: string; icon: string }>;
    expect(val.some((c) => c.id === 'savings')).toBe(true);
    const groc = val.find((c) => c.id === 'groceries');
    expect(groc?.color.startsWith('#')).toBe(true);
  });
});
