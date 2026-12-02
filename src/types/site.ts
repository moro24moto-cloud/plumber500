export type ServiceCategory = 'plumbing' | 'electrical';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  iconName:
    | 'Wrench'
    | 'Droplets'
    | 'Waves'
    | 'Flame'
    | 'Gauge'
    | 'Pipette'
    | 'Zap'
    | 'ToggleRight'
    | 'Cable';
  metaTitle: string;
  metaDescription: string;
  summary: string;
  overview: string;
  problemsSolved: string[];
  workSteps: string[];
  qualityStandards: string[];
  faqs: ServiceFaqItem[];
  relatedSlugs: string[];
}

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  sections: ArticleSection[];
  relatedServiceSlugs: string[];
}

export type GalleryCategory =
  | 'all'
  | 'plumbing'
  | 'piping'
  | 'electrical'
  | 'heaters'
  | 'before-after';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  description: string;
  workType: string;
}

export interface ReviewItem {
  id: string;
  customerName: string;
  district: string;
  serviceType: string;
  comment: string;
  createdAt: string;
}

export interface ContactRequest {
  id: string;
  name: string;
  phone: string;
  serviceType: string;
  problemDetails: string;
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  domain: string;
  phone: string;
  internationalPhone: string;
  whatsappNumber: string;
  heroTitle: string;
  heroSubtitle: string;
  workingHoursText: string;
}

export interface PublicSiteData {
  settings: SiteSettings;
  services: ServiceItem[];
  articles: ArticleItem[];
  gallery: GalleryItem[];
  reviews: ReviewItem[];
}
