export interface CurrencyOption {
  code: string;
  symbol: string;
  shortName: string;
  label: string;
  ratePlaceholder: string;
  expensePresets: number[];
  incomePresets: number[];
}

export const DEFAULT_CURRENCY_CODE = 'EGP';

export const SUPPORTED_CURRENCIES: CurrencyOption[] = [
  {
    code: 'EGP',
    symbol: 'ج.م',
    shortName: 'جنيه',
    label: 'الجنيه المصري (ج.م)',
    ratePlaceholder: '1',
    expensePresets: [20, 50, 100, 200, 500],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'SAR',
    symbol: 'ر.س',
    shortName: 'ريال',
    label: 'الريال السعودي (ر.س)',
    ratePlaceholder: 'مثال: 13.5',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'USD',
    symbol: '$',
    shortName: 'دولار',
    label: 'الدولار الأمريكي ($)',
    ratePlaceholder: 'مثال: 50',
    expensePresets: [5, 10, 20, 50, 100],
    incomePresets: [100, 250, 500, 1000],
  },
  {
    code: 'AED',
    symbol: 'د.إ',
    shortName: 'درهم',
    label: 'الدرهم الإماراتي (د.إ)',
    ratePlaceholder: 'مثال: 13.6',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'KWD',
    symbol: 'د.ك',
    shortName: 'دينار كويتي',
    label: 'الدينار الكويتي (د.ك)',
    ratePlaceholder: 'مثال: 162',
    expensePresets: [1, 5, 10, 20, 50],
    incomePresets: [50, 100, 200, 500],
  },
  {
    code: 'JOD',
    symbol: 'د.أ',
    shortName: 'دينار أردني',
    label: 'الدينار الأردني (د.أ)',
    ratePlaceholder: 'مثال: 70',
    expensePresets: [1, 5, 10, 20, 50],
    incomePresets: [50, 100, 200, 500],
  },
  {
    code: 'QAR',
    symbol: 'ر.ق',
    shortName: 'ريال قطري',
    label: 'الريال القطري (ر.ق)',
    ratePlaceholder: 'مثال: 13.7',
    expensePresets: [10, 20, 50, 100, 200],
    incomePresets: [500, 1000, 2000, 5000],
  },
  {
    code: 'EUR',
    symbol: '€',
    shortName: 'يورو',
    label: 'اليورو (€)',
    ratePlaceholder: 'مثال: 54',
    expensePresets: [5, 10, 20, 50, 100],
    incomePresets: [100, 250, 500, 1000],
  },
];

export function isSupportedCurrencyCode(code?: string | null): code is string {
  return typeof code === 'string' && SUPPORTED_CURRENCIES.some((c) => c.code === code);
}

export function getCurrencyByCode(code?: string | null): CurrencyOption {
  return (
    SUPPORTED_CURRENCIES.find((c) => c.code === code) ?? SUPPORTED_CURRENCIES[0]
  );
}
