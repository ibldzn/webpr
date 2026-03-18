import type { NewsArticle, SiteSettings } from "@bank-dptaspen/shared";

import { absoluteUrl } from "../utils/format";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export const buildOrganizationSchema = (settings: SiteSettings) => {
  return {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: settings.siteName,
    legalName: settings.legalName ?? settings.siteName,
    url: absoluteUrl("/"),
    email: settings.corporateEmail,
    telephone: settings.callCenter ?? settings.corporatePhone,
    address: settings.corporateAddress,
  };
};

export const buildBreadcrumbSchema = (items: BreadcrumbItem[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
};

export const buildArticleSchema = (article: NewsArticle) => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    url: absoluteUrl(article.fullPath),
    image: article.coverImage?.url ? [article.coverImage.url] : undefined,
    description: article.excerpt,
  };
};
