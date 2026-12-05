import type { ExpenseCategory } from '../constants/categories';
import type { Transaction } from '../db/database';
import type { CategorySummaryRow } from './format';

export interface MonthlyExportData {
  monthKey: string;
  monthIncome: number;
  carriedOver: number;
  carryOverEnabled: boolean;
  totalSpent: number;
  remaining: number;
  monthSavingsAdded?: number;
  monthSavingsWithdrawn?: number;
  savingsBalance: number;
  currencySymbol: string;
  breakdown: CategorySummaryRow[];
  transactions: Transaction[];
  categoriesMap: Map<string, ExpenseCategory>;
}
