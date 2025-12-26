
import { AppTranslations } from './types';

export const TRANSLATIONS: Record<'en' | 'fa', AppTranslations> = {
  en: {
    dashboard: "Dashboard",
    contentGen: "AI Creator",
    linkManager: "Links",
    automation: "Automation",
    analytics: "Analytics",
    welcome: "Welcome to LuxFlow",
    generatePost: "Generate Luxury Content",
    activeLink: "Active Ko-fi Link",
    discountCode: "Current Discount",
    totalSales: "Total Sales",
    clicks: "Total Clicks",
    engagement: "Engagement Rate",
    settings: "Settings",
    exportReport: "Export Report",
    promptPlaceholder: "Describe your luxury fashion theme (e.g., Silk evening gowns in black & gold)...",
    generating: "Curating Luxury...",
    save: "Save Asset",
    schedule: "Schedule Post"
  },
  fa: {
    dashboard: "داشبورد",
    contentGen: "خالق هوش مصنوعی",
    linkManager: "لینک‌ها",
    automation: "اتوماسیون",
    analytics: "تحلیل‌ها",
    welcome: "به لوکس‌فلو خوش آمدید",
    generatePost: "تولید محتوای لوکس",
    activeLink: "لینک فعال Ko-fi",
    discountCode: "کد تخفیف فعلی",
    totalSales: "کل فروش",
    clicks: "کل کلیک‌ها",
    engagement: "نرخ تعامل",
    settings: "تنظیمات",
    exportReport: "خروجی گزارش",
    promptPlaceholder: "تم مد لوکس خود را توصیف کنید (مثلاً لباس‌های شب ابریشمی سیاه و طلایی)...",
    generating: "در حال خلق شکوه...",
    save: "ذخیره فایل",
    schedule: "زمان‌بندی پست"
  }
};

export const MOCK_ANALYTICS = [
  { date: 'Mon', clicks: 450, sales: 12, engagement: 2100 },
  { date: 'Tue', clicks: 520, sales: 15, engagement: 2400 },
  { date: 'Wed', clicks: 480, sales: 10, engagement: 2200 },
  { date: 'Thu', clicks: 610, sales: 22, engagement: 3100 },
  { date: 'Fri', clicks: 750, sales: 30, engagement: 4200 },
  { date: 'Sat', clicks: 820, sales: 35, engagement: 4800 },
  { date: 'Sun', clicks: 680, sales: 18, engagement: 3500 },
];

export const KO_FI_LINK = "https://ko-fi.com/s/6473a28899";
export const DISCOUNT_CODE = "INSTA10";
