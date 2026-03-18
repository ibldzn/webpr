import type {
  ExecutiveProfile,
  Footer,
  HomePage,
  Navigation,
  NewsArticle,
  Office,
  Page,
  Product,
  ProductSummary,
  RedirectRule,
  SiteSettings,
} from "@bank-dptaspen/shared";
import { sampleSeedData } from "@bank-dptaspen/shared";

const findMediaByKey = (key?: string | null) => {
  if (!key) {
    return null;
  }

  const asset = sampleSeedData.mediaAssets.find((item) => item.key === key);
  if (!asset) {
    return null;
  }

  return {
    id: asset.key,
    url: `/seed/${asset.fileName}`,
    alt: asset.alt,
    caption: asset.caption ?? null,
  };
};

const findDownloadByKey = (key: string) => {
  const item = sampleSeedData.downloadFiles.find((entry) => entry.key === key);
  if (!item) {
    return undefined;
  }

  return {
    id: item.key,
    title: item.title,
    slug: item.slug,
    description: item.description,
    category: item.category,
    publishedAt: item.publishedAt,
    file: {
      id: item.key,
      url: `#${item.slug}`,
      alt: item.title,
    },
  };
};

export const fallbackSiteSettings = (): SiteSettings => ({
  ...sampleSeedData.siteSettings,
  logo: findMediaByKey("logo"),
  logoMark: findMediaByKey("logo-mark"),
  favicon: findMediaByKey("logo-mark"),
});

export const fallbackNavigation = (): Navigation => sampleSeedData.navigation;

export const fallbackFooter = (): Footer => sampleSeedData.footer;

export const fallbackAnnouncement = () => sampleSeedData.announcementBar;

export const fallbackExecutives = (): ExecutiveProfile[] =>
  sampleSeedData.executives.map((executive) => ({
    id: executive.slug,
    name: executive.name,
    slug: executive.slug,
    role: executive.role,
    tenure: executive.tenure,
    biography: executive.biography,
    photo: findMediaByKey(executive.photoKey),
  }));

export const fallbackOffices = (): Office[] =>
  sampleSeedData.offices.map((office) => ({
    id: office.slug,
    name: office.name,
    slug: office.slug,
    address: office.address,
    city: office.city,
    province: office.province,
    phone: office.phone,
    latitude: office.latitude,
    longitude: office.longitude,
    mapUrl: office.mapUrl,
    isHeadOffice: office.isHeadOffice,
  }));

export const fallbackProductCategories = (): ProductSummary[] =>
  sampleSeedData.categories.map((category) => ({
    id: category.slug,
    title: category.title,
    slug: category.slug,
    fullPath: category.fullPath,
    excerpt: category.summary,
    category: category.slug,
    featuredImage: findMediaByKey(category.hero?.backgroundImageKey),
    hero: category.hero
      ? {
          eyebrow: category.hero.eyebrow,
          title: category.hero.title,
          description: category.hero.description,
          backgroundImage: findMediaByKey(category.hero.backgroundImageKey),
          primaryAction: ("primaryAction" in category.hero ? category.hero.primaryAction : undefined) as ProductSummary["hero"] extends { primaryAction?: infer T } ? T : never,
          secondaryAction: ("secondaryAction" in category.hero ? category.hero.secondaryAction : undefined) as ProductSummary["hero"] extends { secondaryAction?: infer T } ? T : never,
        }
      : null,
  }));

const brochureBySlug = (slug: string) => {
  const item = sampleSeedData.brochures.find((entry) => entry.slug === slug);
  if (!item) {
    return undefined;
  }

  return {
    id: item.slug,
    title: item.title,
    slug: item.slug,
    summary: item.summary,
    image:
      findMediaByKey(item.imageKey) ?? {
        id: item.slug,
        url: "#",
      },
    relatedCategory: item.relatedCategory,
  };
};

export const fallbackProducts = (): Product[] =>
  sampleSeedData.products.map((product) => ({
    id: product.slug,
    title: product.title,
    slug: product.slug,
    fullPath: product.fullPath,
    excerpt: product.summary,
    summary: product.summary,
    category: product.category,
    body: product.body,
    benefits: product.benefits,
    requirements: product.requirements,
    procedures: product.procedures,
    downloads: (product.downloads ?? [])
      .map(findDownloadByKey)
      .filter((item): item is NonNullable<ReturnType<typeof findDownloadByKey>> => Boolean(item)),
    brochures: (product.brochures ?? [])
      .map(brochureBySlug)
      .filter((item): item is NonNullable<ReturnType<typeof brochureBySlug>> => Boolean(item)),
    hero: null,
    seo: undefined,
    cta: product.callToAction,
    calculator: product.calculator,
  }));

export const fallbackNews = (): NewsArticle[] =>
  sampleSeedData.news.map((article) => ({
    id: article.slug,
    title: article.title,
    slug: article.slug,
    fullPath: article.fullPath,
    excerpt: article.excerpt,
    publishedAt: article.publishedAt,
    coverImage: findMediaByKey(article.coverImageKey),
    body: article.body,
    seo: undefined,
  }));

export const fallbackPages = (): Page[] => {
  const downloads = new Map(
    sampleSeedData.downloadFiles
      .map((item) => [item.key, findDownloadByKey(item.key)] as const)
      .filter((entry): entry is [string, NonNullable<ReturnType<typeof findDownloadByKey>>] => Boolean(entry[1])),
  );
  const executives = new Map(fallbackExecutives().map((item) => [item.slug, item] as const));
  const offices = new Map(fallbackOffices().map((item) => [item.slug, item] as const));

  return sampleSeedData.pages.map((page) => ({
    id: page.slug,
    title: page.title,
    slug: page.slug,
    fullPath: page.fullPath,
    excerpt: page.excerpt,
    pageType: page.pageType,
    hero: page.hero
      ? {
          eyebrow: page.hero.eyebrow,
          title: page.hero.title,
          description: page.hero.description,
          backgroundImage: findMediaByKey(page.hero.backgroundImageKey),
          primaryAction: ("primaryAction" in page.hero ? page.hero.primaryAction : undefined) as Page["hero"] extends { primaryAction?: infer T } ? T : never,
          secondaryAction: ("secondaryAction" in page.hero ? page.hero.secondaryAction : undefined) as Page["hero"] extends { secondaryAction?: infer T } ? T : never,
        }
      : null,
    body: page.body,
    blocks:
      (page.layout as Array<{
        blockType: string;
        title?: string;
        description?: string;
        content?: unknown;
        items?: Array<{ title: string; description: string; href?: string }> | string[];
      }> | undefined)?.map((block) => {
        if (block.blockType === "rich-text") {
          return {
            type: "rich-text" as const,
            title: block.title,
            content: block.content,
          };
        }

        if (block.blockType === "card-grid") {
          return {
            type: "card-grid" as const,
            title: block.title ?? "",
            description: block.description,
            items: (block.items as Array<{ title: string; description: string; href?: string }>).map((item) => ({
              title: item.title,
              description: item.description,
              href: item.href,
              image: null,
            })),
          };
        }

        if (block.blockType === "download-list") {
          return {
            type: "download-list" as const,
            title: block.title ?? "",
            description: block.description,
            items: (block.items as string[])
              .map((key) => downloads.get(key))
              .filter((item): item is NonNullable<ReturnType<typeof findDownloadByKey>> => Boolean(item)),
          };
        }

        if (block.blockType === "office-list") {
          return {
            type: "office-list" as const,
            title: block.title ?? "",
            description: block.description,
            items: (block.items as string[])
              .map((slug) => offices.get(slug))
              .filter((item): item is Office => Boolean(item)),
          };
        }

        return {
          type: "leadership" as const,
          title: block.title ?? "",
          description: block.description,
          items: (block.items as string[])
            .map((slug) => executives.get(slug))
            .filter((item): item is ExecutiveProfile => Boolean(item)),
        };
      }) ?? [],
    attachments: (page.attachments ?? [])
      .map((key) => downloads.get(key))
      .filter((item): item is NonNullable<ReturnType<typeof findDownloadByKey>> => Boolean(item)),
    reportType: page.reportType,
    leadFormType: page.leadFormType,
    externalEmbedUrl: page.externalEmbedUrl,
    relatedOffices: (page.relatedOffices ?? [])
      .map((slug) => offices.get(slug))
      .filter((item): item is Office => Boolean(item)),
    relatedExecutives: (page.relatedExecutives ?? [])
      .map((slug) => executives.get(slug))
      .filter((item): item is ExecutiveProfile => Boolean(item)),
    seo: undefined,
  }));
};

export const fallbackHomepage = (): HomePage => {
  const categories = fallbackProductCategories();
  const news = fallbackNews();

  return {
    hero: {
      eyebrow: sampleSeedData.homepage.hero.eyebrow,
      title: sampleSeedData.homepage.hero.title,
      description: sampleSeedData.homepage.hero.description,
      backgroundImage: findMediaByKey(sampleSeedData.homepage.hero.backgroundImageKey),
      primaryAction: sampleSeedData.homepage.hero.primaryAction,
      secondaryAction: sampleSeedData.homepage.hero.secondaryAction,
    },
    quickLinks: sampleSeedData.homepage.quickLinks,
    featuredCategories: sampleSeedData.homepage.featuredCategories
      .map((slug) => categories.find((item) => item.slug === slug))
      .filter((item): item is ProductSummary => Boolean(item)),
    featuredNews: sampleSeedData.homepage.featuredNews
      .map((slug) => news.find((item) => item.slug === slug))
      .filter((item): item is NewsArticle => Boolean(item)),
    trustStatement: {
      title: sampleSeedData.homepage.trustStatement.title,
      description: sampleSeedData.homepage.trustStatement.description,
      image: findMediaByKey(sampleSeedData.homepage.trustStatement.imageKey),
    },
    serviceBanner: sampleSeedData.homepage.serviceBanner
      ? {
          title: sampleSeedData.homepage.serviceBanner.title,
          image: findMediaByKey(sampleSeedData.homepage.serviceBanner.imageKey),
        }
      : undefined,
    seo: sampleSeedData.homepage.seo,
  };
};

export const fallbackRedirects = (): RedirectRule[] =>
  sampleSeedData.redirects.map((item) => ({
    id: item.from,
    from: item.from,
    to: item.to,
    permanent: item.permanent,
  }));

export const fallbackAllPaths = () => [
  ...fallbackPages().map((item) => item.fullPath),
  ...fallbackProductCategories().map((item) => item.fullPath),
  ...fallbackProducts().map((item) => item.fullPath),
  ...fallbackNews().map((item) => item.fullPath),
  "/berita",
];
