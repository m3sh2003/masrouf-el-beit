import type { LucideIcon } from 'lucide-react';
import {
  Apple,
  Beef,
  ShoppingBasket,
  Croissant,
  Receipt,
  GraduationCap,
  HeartPulse,
  Car,
  Sparkles,
  Shirt,
  CircleAlert,
  Coffee,
  Home,
  Gift,
  Utensils,
  Wallet,
  Baby,
  Wrench,
  Fuel,
  Smartphone,
  PiggyBank,
} from 'lucide-react';

export type CategoryIconName =
  | 'apple'
  | 'beef'
  | 'basket'
  | 'croissant'
  | 'receipt'
  | 'graduation'
  | 'health'
  | 'car'
  | 'sparkles'
  | 'shirt'
  | 'alert'
  | 'coffee'
  | 'home'
  | 'gift'
  | 'utensils'
  | 'wallet'
  | 'baby'
  | 'wrench'
  | 'fuel'
  | 'smartphone'
  | 'piggy';

export const CATEGORY_ICONS: Record<CategoryIconName, LucideIcon> = {
  apple: Apple,
  beef: Beef,
  basket: ShoppingBasket,
  croissant: Croissant,
  receipt: Receipt,
  graduation: GraduationCap,
  health: HeartPulse,
  car: Car,
  sparkles: Sparkles,
  shirt: Shirt,
  alert: CircleAlert,
  coffee: Coffee,
  home: Home,
  gift: Gift,
  utensils: Utensils,
  wallet: Wallet,
  baby: Baby,
  wrench: Wrench,
  fuel: Fuel,
  smartphone: Smartphone,
  piggy: PiggyBank,
};

export const ICON_PICKER_OPTIONS: { name: CategoryIconName; label: string }[] = [
  { name: 'apple', label: 'خضار' },
  { name: 'beef', label: 'لحوم' },
  { name: 'basket', label: 'بقالة' },
  { name: 'croissant', label: 'مخبوزات' },
  { name: 'receipt', label: 'فواتير' },
  { name: 'graduation', label: 'دروس' },
  { name: 'health', label: 'صحة' },
  { name: 'car', label: 'مواصلات' },
  { name: 'sparkles', label: 'منظفات' },
  { name: 'shirt', label: 'ملابس' },
  { name: 'alert', label: 'طوارئ' },
  { name: 'home', label: 'البيت' },
  { name: 'baby', label: 'أطفال' },
  { name: 'utensils', label: 'أكل' },
  { name: 'coffee', label: 'ضيافة' },
  { name: 'gift', label: 'مناسبات' },
  { name: 'wrench', label: 'صيانة' },
  { name: 'smartphone', label: 'اتصالات' },
  { name: 'fuel', label: 'بنزين/غاز' },
  { name: 'piggy', label: 'تحويش' },
  { name: 'wallet', label: 'أخرى' },
];

export interface CategoryColorPreset {
  id: string;
  color: string;
  softBg: string;
  textColor: string;
  ringColor: string;
}

export const CATEGORY_COLOR_PRESETS: CategoryColorPreset[] = [
  { id: 'emerald', color: '#10B981', softBg: '#ECFDF5', textColor: '#047857', ringColor: '#A7F3D0' },
  { id: 'rose', color: '#F43F5E', softBg: '#FFF1F2', textColor: '#BE123C', ringColor: '#FECDD3' },
  { id: 'amber', color: '#F59E0B', softBg: '#FFFBEB', textColor: '#B45309', ringColor: '#FDE68A' },
  { id: 'orange', color: '#F97316', softBg: '#FFF7ED', textColor: '#C2410C', ringColor: '#FED7AA' },
  { id: 'sky', color: '#0EA5E9', softBg: '#F0F9FF', textColor: '#0369A1', ringColor: '#BAE6FD' },
  { id: 'indigo', color: '#6366F1', softBg: '#EEF2FF', textColor: '#4338CA', ringColor: '#C7D2FE' },
  { id: 'teal', color: '#0F766E', softBg: '#F0FDFA', textColor: '#0F766E', ringColor: '#99F6E4' },
  { id: 'cyan', color: '#06B6D4', softBg: '#ECFEFF', textColor: '#0E7490', ringColor: '#A5F3FC' },
  { id: 'violet', color: '#8B5CF6', softBg: '#F5F3FF', textColor: '#6D28D9', ringColor: '#DDD6FE' },
  { id: 'pink', color: '#EC4899', softBg: '#FDF2F8', textColor: '#BE185D', ringColor: '#FBCFE8' },
  { id: 'slate', color: '#64748B', softBg: '#F1F5F9', textColor: '#334155', ringColor: '#CBD5E1' },
];

export interface ExpenseCategory {
  id: string;
  name: string;
  subtitle: string;
  icon: CategoryIconName;
  color: string;
  softBg: string;
  textColor: string;
  ringColor: string;
  isCustom?: boolean;
}

export const SAVINGS_CATEGORY_ID = 'savings';
export const SAVINGS_WITHDRAW_METHOD = 'سحب من التحويش';

export const MISC_CATEGORY: ExpenseCategory = {
  id: 'misc',
  name: 'طوارئ ونثريات',
  subtitle: 'مناسبات، مجاملات، أخرى',
  icon: 'alert',
  color: '#64748B',
  softBg: '#F1F5F9',
  textColor: '#334155',
  ringColor: '#CBD5E1',
};

export const SAVINGS_CATEGORY: ExpenseCategory = {
  id: SAVINGS_CATEGORY_ID,
  name: 'تحويش وادخار',
  subtitle: 'حجز مبلغ في صندوق التحويش',
  icon: 'piggy',
  color: '#2563EB',
  softBg: '#EFF6FF',
  textColor: '#1D4ED8',
  ringColor: '#BFDBFE',
};

export const DEFAULT_CATEGORIES: ExpenseCategory[] = [
  {
    id: 'veg_fruit',
    name: 'خضار وفاكهة',
    subtitle: 'السوق، خضار، فاكهة',
    icon: 'apple',
    color: '#10B981',
    softBg: '#ECFDF5',
    textColor: '#047857',
    ringColor: '#A7F3D0',
  },
  {
    id: 'meat_poultry',
    name: 'لحوم وفراخ وأسماك',
    subtitle: 'جزارة، فراخ، سمك، بيض',
    icon: 'beef',
    color: '#F43F5E',
    softBg: '#FFF1F2',
    textColor: '#BE123C',
    ringColor: '#FECDD3',
  },
  {
    id: 'groceries',
    name: 'بقالة وسوبر ماركت',
    subtitle: 'ألبان، جبن، زيت، سكر، مستلزمات مطبخ',
    icon: 'basket',
    color: '#F59E0B',
    softBg: '#FFFBEB',
    textColor: '#B45309',
    ringColor: '#FDE68A',
  },
  {
    id: 'bakery',
    name: 'عيش ومخبوزات',
    subtitle: 'فرن، فينو، مخبوزات',
    icon: 'croissant',
    color: '#F97316',
    softBg: '#FFF7ED',
    textColor: '#C2410C',
    ringColor: '#FED7AA',
  },
  {
    id: 'bills',
    name: 'فواتير وإنترنت',
    subtitle: 'نت أرضي، كهرباء، غاز، مياه، شحن موبايل',
    icon: 'receipt',
    color: '#0EA5E9',
    softBg: '#F0F9FF',
    textColor: '#0369A1',
    ringColor: '#BAE6FD',
  },
  {
    id: 'kids_edu',
    name: 'دروس ومصاريف الأولاد',
    subtitle: 'دروس خصوصية، حضانة/مدرسة، كتب وأدوات',
    icon: 'graduation',
    color: '#6366F1',
    softBg: '#EEF2FF',
    textColor: '#4338CA',
    ringColor: '#C7D2FE',
  },
  {
    id: 'health',
    name: 'صحة وأدوية',
    subtitle: 'صيدلية، كشف، تحاليل',
    icon: 'health',
    color: '#EF4444',
    softBg: '#FEF2F2',
    textColor: '#B91C1C',
    ringColor: '#FECACA',
  },
  {
    id: 'transport',
    name: 'مواصلات ومشاوير',
    subtitle: 'توك توك، تاكسي، مواصلات',
    icon: 'car',
    color: '#06B6D4',
    softBg: '#ECFEFF',
    textColor: '#0E7490',
    ringColor: '#A5F3FC',
  },
  {
    id: 'home_supplies',
    name: 'مستلزمات البيت والمنظفات',
    subtitle: 'مسحوق، صابون، أدوات منزلية، صيانة',
    icon: 'sparkles',
    color: '#0F766E',
    softBg: '#F0FDFA',
    textColor: '#0F766E',
    ringColor: '#99F6E4',
  },
  {
    id: 'clothes',
    name: 'ملابس ومستلزمات شخصية',
    subtitle: 'هدوم، أحذية، مستلزمات شخصية',
    icon: 'shirt',
    color: '#8B5CF6',
    softBg: '#F5F3FF',
    textColor: '#6D28D9',
    ringColor: '#DDD6FE',
  },
  MISC_CATEGORY,
  SAVINGS_CATEGORY,
];

export const PAYMENT_METHODS = [
  'كاش (نقدي)',
  'إنستاباي (InstaPay)',
  'فودافون كاش / محفظة',
  'تحويل بنكي',
  SAVINGS_WITHDRAW_METHOD,
] as const;

export function getCategoryIcon(iconName?: CategoryIconName): LucideIcon {
  if (!iconName) return Wallet;
  return CATEGORY_ICONS[iconName] ?? Wallet;
}
