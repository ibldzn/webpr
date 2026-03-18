import "server-only";

import { draftMode } from "next/headers";

import type { Footer, HomePage, Navigation, NewsArticle, Office, Page, Product, ProductSummary, SiteSettings } from "@bank-dptaspen/shared";

import {
  fallbackAllPaths,
  fallbackAnnouncement,
  fallbackExecutives,
  fallbackFooter,
  fallbackHomepage,
  fallbackNavigation,
  fallbackNews,
  fallbackOffices,
  fallbackPages,
  fallbackProductCategories,
  fallbackProducts,
  fallbackRedirects,
  fallbackSiteSettings,
} from "./fallback";
import {
  mapExecutive,
  mapFooter,
  mapHomepage,
  mapNavigation,
  mapNewsArticle,
  mapOffice,
  mapPage,
  mapProduct,
  mapProductSummary,
  mapSiteSettings,
} from "../mappers/content";
import { normalizePath } from "../utils/format";

type PayloadCollectionResponse<T> = {
  docs: T[];
};

type PayloadQuery = Record<string, string | number | boolean | undefined>;

const cmsBaseUrl = process.env.CMS_PUBLIC_URL ?? "http://localhost:3001";

const buildQuery = (query?: PayloadQuery) => {
  if (!query) {
    return "";
  }

  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) {
      continue;
    }

    params.set(key, String(value));
  }

  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
};

const cmsFetch = async <T>(pathname: string, query?: PayloadQuery, init?: RequestInit) => {
  const { isEnabled } = await draftMode();
  const response = await fetch(`${cmsBaseUrl}${pathname}${buildQuery({
    ...query,
    draft: isEnabled ? true : query?.draft,
  })}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: isEnabled ? "no-store" : init?.cache,
    next: {
      tags: ["cms", pathname],
    },
  });

  if (!response.ok) {
    throw new Error(`CMS request failed for ${pathname}: ${response.status}`);
  }

  return (await response.json()) as T;
};

const getFirstDoc = async <T>(collection: string, field: string, value: string) => {
  const response = await cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>(
    `/api/${collection}`,
    {
      depth: 3,
      limit: 1,
      [`where[${field}][equals]`]: value,
    },
  );

  return response.docs[0];
};

export const getSiteSettings = async (): Promise<SiteSettings> => {
  try {
    const data = await cmsFetch<Record<string, unknown>>("/api/globals/site-settings", {
      depth: 2,
    });
    return mapSiteSettings(data);
  } catch {
    return fallbackSiteSettings();
  }
};

export const getNavigation = async (): Promise<Navigation> => {
  try {
    const data = await cmsFetch<Record<string, unknown>>("/api/globals/primary-navigation", {
      depth: 2,
    });
    return mapNavigation(data);
  } catch {
    return fallbackNavigation();
  }
};

export const getFooter = async (): Promise<Footer> => {
  try {
    const data = await cmsFetch<Record<string, unknown>>("/api/globals/footer", {
      depth: 2,
    });
    return mapFooter(data);
  } catch {
    return fallbackFooter();
  }
};

export const getHomepage = async (): Promise<HomePage> => {
  try {
    const data = await cmsFetch<Record<string, unknown>>("/api/globals/homepage", {
      depth: 3,
    });
    return mapHomepage(data);
  } catch {
    return fallbackHomepage();
  }
};

export const getAnnouncementBar = async () => {
  try {
    return await cmsFetch<Record<string, unknown>>("/api/globals/announcement-bar", {
      depth: 1,
    });
  } catch {
    return fallbackAnnouncement();
  }
};

export const getPageByPath = async (fullPath: string): Promise<Page | null> => {
  try {
    const page = await getFirstDoc("pages", "fullPath", normalizePath(fullPath));
    return page ? mapPage(page) : null;
  } catch {
    return fallbackPages().find((page) => normalizePath(page.fullPath) === normalizePath(fullPath)) ?? null;
  }
};

export const getProductCategoryByPath = async (fullPath: string): Promise<ProductSummary | null> => {
  try {
    const category = await getFirstDoc("product-categories", "fullPath", normalizePath(fullPath));
    return category ? mapProductSummary(category) : null;
  } catch {
    return fallbackProductCategories().find((item) => normalizePath(item.fullPath) === normalizePath(fullPath)) ?? null;
  }
};

export const getProductByPath = async (fullPath: string): Promise<Product | null> => {
  try {
    const product = await getFirstDoc("products-services", "fullPath", normalizePath(fullPath));
    return product ? mapProduct(product) : null;
  } catch {
    return fallbackProducts().find((item) => normalizePath(item.fullPath) === normalizePath(fullPath)) ?? null;
  }
};

export const getProductsByCategory = async (categoryId: string | number): Promise<Product[]> => {
  try {
    const response = await cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>(
      "/api/products-services",
      {
        depth: 3,
        sort: "sortOrder",
        "where[category][equals]": categoryId,
        limit: 100,
      },
    );

    return response.docs.map(mapProduct);
  } catch {
    const categories = fallbackProductCategories();
    const matchedCategory = categories.find((item) => String(item.id) === String(categoryId));
    return fallbackProducts().filter((item) => item.category === matchedCategory?.slug);
  }
};

export const getNewsList = async (): Promise<NewsArticle[]> => {
  try {
    const response = await cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>("/api/news", {
      depth: 2,
      sort: "-publishedAt",
      limit: 24,
    });

    return response.docs.map(mapNewsArticle);
  } catch {
    return fallbackNews();
  }
};

export const getNewsBySlug = async (slug: string): Promise<NewsArticle | null> => {
  try {
    const article = await getFirstDoc("news", "slug", slug);
    return article ? mapNewsArticle(article) : null;
  } catch {
    return fallbackNews().find((item) => item.slug === slug) ?? null;
  }
};

export const getNewsByLegacyPath = async (fullPath: string): Promise<NewsArticle | null> => {
  try {
    const article = await getFirstDoc("news", "fullPath", normalizePath(fullPath));
    return article ? mapNewsArticle(article) : null;
  } catch {
    return fallbackNews().find((item) => normalizePath(item.fullPath) === normalizePath(fullPath)) ?? null;
  }
};

export const getOffices = async (): Promise<Office[]> => {
  try {
    const response = await cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>("/api/offices", {
      depth: 1,
      sort: "sortOrder",
      limit: 100,
    });

    return response.docs.map(mapOffice);
  } catch {
    return fallbackOffices();
  }
};

export const getExecutives = async () => {
  try {
    const response = await cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>("/api/executives", {
      depth: 2,
      sort: "sortOrder",
      limit: 20,
    });

    return response.docs.map(mapExecutive);
  } catch {
    return fallbackExecutives();
  }
};

export const getRedirect = async (from: string) => {
  try {
    return await getFirstDoc("redirects", "from", normalizePath(from));
  } catch {
    return fallbackRedirects().find((item) => normalizePath(item.from) === normalizePath(from)) ?? null;
  }
};

export const getAllPaths = async () => {
  try {
    const [pages, categories, products, news] = await Promise.all([
      cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>("/api/pages", {
        depth: 0,
        limit: 200,
      }),
      cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>("/api/product-categories", {
        depth: 0,
        limit: 20,
      }),
      cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>("/api/products-services", {
        depth: 0,
        limit: 200,
      }),
      cmsFetch<PayloadCollectionResponse<Record<string, unknown>>>("/api/news", {
        depth: 0,
        limit: 200,
      }),
    ]);

    return [
      ...pages.docs.map((doc) => normalizePath((doc.fullPath as string | undefined) ?? "/")),
      ...categories.docs.map((doc) => normalizePath((doc.fullPath as string | undefined) ?? "/")),
      ...products.docs.map((doc) => normalizePath((doc.fullPath as string | undefined) ?? "/")),
      ...news.docs.map((doc) => normalizePath((doc.fullPath as string | undefined) ?? "/")),
      "/berita",
    ];
  } catch {
    return fallbackAllPaths();
  }
};
