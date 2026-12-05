export interface CurrencyOption {
  code: string;
  symbol: string;
  label: string;
  expensePresets: number[];
  incomePresets: number[];
}

export const DEFAULT_CURRENCY_CODE = 'EGP';

export const SUPPORTED_CURRENCIES: CurrencyOption[] = [
  {
    code: 'EGP',
    symbol: 'ج.م',
    label: 'الجنيه المصري (ج.م)',
    expensePresets: [20, 50, 100, 200, 500],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'SAR',
    symbol: 'ر.س',
    label: 'الريال السعودي (ر.س)',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'AED',
    symbol: 'د.إ',
    label: 'الدرهم الإماراتي (د.إ)',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'KWD',
    symbol: 'د.ك',
    label: 'الدينار الكويتي (د.ك)',
    expensePresets: [1, 5, 10, 20, 50],
    incomePresets: [50, 100, 200, 500],
  },
  {
    code: 'JOD',
    symbol: 'د.أ',
    label: 'الدينار الأردني (د.أ)',
    expensePresets: [1, 5, 10, 20, 50],
    incomePresets: [50, 100, 200, 500],
  },
  {
    code: 'QAR',
    symbol: 'ر.ق',
    label: 'الريال القطري (ر.ق)',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'USD',
    symbol: '$',
    label: 'الدولار الأمريكي ($)',
    expensePresets: [5, 10, 20, 50, 100],
    incomePresets: [100, 250, 500, 1000],
  },
];

export function getCurrencyByCode(code?: string | null): CurrencyOption {
  return (
    SUPPORTED_CURRENCIES.find((c) => c.code === code) ?? SUPPORTED_CURRENCIES[0]
  );
}
