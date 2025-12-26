
export type Language = 'en' | 'fa';

export interface PostTemplate {
  id: string;
  title: string;
  platform: 'instagram' | 'pinterest';
  imageUrl: string;
  captionEn: string;
  captionFa: string;
}

export interface AnalyticsData {
  clicks: number;
  sales: number;
  engagement: number;
  date: string;
}

export interface AppTranslations {
  dashboard: string;
  contentGen: string;
  linkManager: string;
  automation: string;
  analytics: string;
  welcome: string;
  generatePost: string;
  activeLink: string;
  discountCode: string;
  totalSales: string;
  clicks: string;
  engagement: string;
  settings: string;
  exportReport: string;
  promptPlaceholder: string;
  generating: string;
  save: string;
  schedule: string;
}
