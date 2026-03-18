import type { LEAD_TYPES, PRODUCT_CATEGORY_SLUGS, REPORT_TYPES, USER_ROLES } from "./constants";

export type ProductCategorySlug = (typeof PRODUCT_CATEGORY_SLUGS)[number];
export type ReportType = (typeof REPORT_TYPES)[number];
export type UserRole = (typeof USER_ROLES)[number];
export type LeadType = (typeof LEAD_TYPES)[number];

export interface MediaAsset {
  id: string | number;
  alt?: string | null;
  caption?: string | null;
  url: string;
  width?: number | null;
  height?: number | null;
  mimeType?: string | null;
}

export interface LinkItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface SEOFields {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  ogImage?: MediaAsset | null;
  keywords?: string[];
}

export interface HeroBlock {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryAction?: LinkItem;
  secondaryAction?: LinkItem;
  backgroundImage?: MediaAsset | null;
}

export interface CardGridBlock {
  type: "card-grid";
  title: string;
  description?: string;
  items: Array<{
    title: string;
    description: string;
    href?: string;
    image?: MediaAsset | null;
  }>;
}

export interface RichTextBlock {
  type: "rich-text";
  title?: string;
  content: unknown;
}

export interface DownloadListBlock {
  type: "download-list";
  title: string;
  description?: string;
  reportType?: ReportType;
  items?: DownloadFile[];
}

export interface LeadershipBlock {
  type: "leadership";
  title: string;
  description?: string;
  items?: ExecutiveProfile[];
}

export interface OfficeListBlock {
  type: "office-list";
  title: string;
  description?: string;
  items?: Office[];
}

export type PageBlock =
  | CardGridBlock
  | RichTextBlock
  | DownloadListBlock
  | LeadershipBlock
  | OfficeListBlock;

export interface SiteSettings {
  siteName: string;
  siteTagline?: string;
  legalName?: string;
  defaultSeo: SEOFields;
  logo?: MediaAsset | null;
  logoMark?: MediaAsset | null;
  favicon?: MediaAsset | null;
  corporateAddress: string;
  corporateEmail: string;
  corporatePhone: string;
  callCenter?: string;
  whatsappNumber?: string;
  socialLinks: LinkItem[];
}

export interface NavigationGroup {
  label: string;
  href?: string;
  children?: LinkItem[];
}

export interface Navigation {
  primary: NavigationGroup[];
  utility?: LinkItem[];
}

export interface Footer {
  aboutText?: string;
  columns: Array<{
    title: string;
    links: LinkItem[];
  }>;
  badges?: Array<{
    label: string;
    description?: string;
    image?: MediaAsset | null;
  }>;
  legalText?: string;
}

export interface AnnouncementBar {
  enabled: boolean;
  text: string;
  link?: LinkItem;
  tone?: "info" | "warning" | "success";
}

export interface BasePage {
  id: string | number;
  title: string;
  slug: string;
  fullPath: string;
  excerpt?: string;
  seo?: SEOFields;
  hero?: HeroBlock | null;
}

export interface Page extends BasePage {
  pageType:
    | "company"
    | "report"
    | "career"
    | "generic"
    | "contact"
    | "governance"
    | "lead-form"
    | "wbs";
  body?: unknown;
  blocks: PageBlock[];
  attachments?: DownloadFile[];
  reportType?: ReportType;
  leadFormType?: LeadType;
  externalEmbedUrl?: string;
  relatedOffices?: Office[];
  relatedExecutives?: ExecutiveProfile[];
}

export interface HomePage {
  hero: HeroBlock;
  quickLinks: LinkItem[];
  featuredCategories: ProductSummary[];
  featuredNews: NewsArticle[];
  trustStatement: {
    title: string;
    description: string;
    image?: MediaAsset | null;
  };
  serviceBanner?: {
    title: string;
    image?: MediaAsset | null;
  };
  seo?: SEOFields;
}

export interface NewsArticle extends BasePage {
  publishedAt: string;
  coverImage?: MediaAsset | null;
  body: unknown;
  categories?: string[];
  tags?: string[];
}

export interface ProductSummary extends BasePage {
  category: ProductCategorySlug;
  featuredImage?: MediaAsset | null;
}

export interface CalculatorConfig {
  enabled: boolean;
  title?: string;
  description?: string;
  amountLabel?: string;
  amountPlaceholder?: string;
  termLabel?: string;
  options?: Array<{
    label: string;
    value: string;
    interestRate?: number;
  }>;
}

export interface Product extends BasePage {
  category: ProductCategorySlug;
  summary: string;
  body?: unknown;
  benefits: string[];
  requirements: string[];
  procedures?: string[];
  cta?: LinkItem;
  calculator?: CalculatorConfig;
  downloads?: DownloadFile[];
  brochures?: BrochureItem[];
}

export interface Service extends Product {}

export interface Report {
  id: string | number;
  title: string;
  slug: string;
  type: ReportType;
  summary?: string;
  publishedAt: string;
  periodLabel?: string;
  file?: MediaAsset | null;
  thumbnail?: MediaAsset | null;
  relatedPageSlug?: string;
}

export interface DownloadFile {
  id: string | number;
  title: string;
  slug: string;
  description?: string;
  file: MediaAsset;
  category?: string;
  publishedAt?: string;
}

export interface BrochureItem {
  id: string | number;
  title: string;
  slug: string;
  summary?: string;
  image: MediaAsset;
  relatedCategory?: ProductCategorySlug;
}

export interface ExecutiveProfile {
  id: string | number;
  name: string;
  slug: string;
  role: string;
  tenure?: string;
  biography: unknown;
  photo?: MediaAsset | null;
}

export interface Office {
  id: string | number;
  name: string;
  slug: string;
  address: string;
  city: string;
  province: string;
  phone?: string;
  latitude?: number;
  longitude?: number;
  mapUrl?: string;
  isHeadOffice?: boolean;
}

export interface CareerPage extends BasePage {
  intro?: unknown;
  embedUrl?: string;
}

export interface JobPosting {
  id: string | number;
  title: string;
  slug: string;
  location: string;
  department?: string;
  employmentType?: string;
  publishedAt: string;
  closeAt?: string;
  body: unknown;
  externalApplyUrl?: string;
}

export interface LeadSubmission {
  fullName: string;
  email?: string;
  phone: string;
  leadType: LeadType;
  city?: string;
  jobTitle?: string;
  amount?: number;
  productSlug?: string;
  message?: string;
}

export interface WBSSubmission {
  fullName?: string;
  email?: string;
  phone?: string;
  incidentType: string;
  reportedPersonName?: string;
  reportedPersonRole?: string;
  incidentDate?: string;
  incidentLocation?: string;
  incidentValue?: number;
  chronology: string;
  evidenceAssetId?: string | number;
}

export interface AuditLog {
  id: string | number;
  collection: string;
  operation: "create" | "update" | "delete";
  actor?: {
    id?: string | number;
    email?: string;
    role?: UserRole;
  };
  documentId?: string | number;
  documentSlug?: string;
  createdAt: string;
  diff?: unknown;
}

export interface RedirectRule {
  id: string | number;
  from: string;
  to: string;
  permanent: boolean;
}

export interface SearchDocument {
  id: string | number;
  kind: "page" | "news" | "product" | "office";
  title: string;
  href: string;
  summary?: string;
  keywords?: string[];
}
