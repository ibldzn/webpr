import type {
  BrochureItem,
  DownloadFile,
  ExecutiveProfile,
  Footer,
  HeroBlock,
  HomePage,
  LinkItem,
  MediaAsset,
  Navigation,
  NavigationGroup,
  NewsArticle,
  Office,
  Page,
  PageBlock,
  Product,
  ProductSummary,
  SEOFields,
  SiteSettings,
} from "@bank-dptaspen/shared";

const getString = (value: unknown) => (typeof value === "string" ? value : undefined);

const getNumber = (value: unknown) => (typeof value === "number" ? value : undefined);

const asRecord = (value: unknown) => {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
};

const asArray = <T = unknown>(value: unknown) => {
  return Array.isArray(value) ? (value as T[]) : [];
};

export const mapMedia = (value: unknown): MediaAsset | null => {
  const record = asRecord(value);
  const url = getString(record.url);

  if (!url) {
    return null;
  }

  return {
    id: (record.id as string | number | undefined) ?? url,
    url,
    alt: getString(record.alt),
    caption: getString(record.caption),
    width: getNumber(record.width) ?? null,
    height: getNumber(record.height) ?? null,
    mimeType: getString(record.mimeType) ?? null,
  };
};

export const mapLink = (value: unknown): LinkItem | undefined => {
  const record = asRecord(value);
  const label = getString(record.label);
  const href = getString(record.href);

  if (!label || !href) {
    return undefined;
  }

  return {
    label,
    href,
    description: getString(record.description),
    external: Boolean(record.external),
  };
};

export const mapSeo = (value: unknown): SEOFields | undefined => {
  const record = asRecord(value);

  return {
    title: getString(record.title),
    description: getString(record.description),
    canonicalUrl: getString(record.canonicalUrl),
    noIndex: Boolean(record.noIndex),
    ogImage: mapMedia(record.ogImage),
    keywords: asArray<Record<string, unknown>>(record.keywords)
      .map((item) => getString(item.value))
      .filter((item): item is string => Boolean(item)),
  };
};

export const mapDownloadFile = (value: unknown): DownloadFile => {
  const record = asRecord(value);
  const file =
    mapMedia(record.file) ??
    mapMedia(value) ?? {
      id: (record.id as string | number | undefined) ?? "",
      url: getString(record.url) ?? "",
    };

  return {
    id: (record.id as string | number | undefined) ?? "",
    title: getString(record.title) ?? "",
    slug: getString(record.slug) ?? "",
    description: getString(record.description),
    category: getString(record.category),
    publishedAt: getString(record.publishedAt),
    file,
  };
};

export const mapBrochureItem = (value: unknown): BrochureItem => {
  const record = asRecord(value);

  return {
    id: (record.id as string | number | undefined) ?? "",
    title: getString(record.title) ?? "",
    slug: getString(record.slug) ?? "",
    summary: getString(record.summary),
    image:
      mapMedia(record.image) ?? {
        id: (record.id as string | number | undefined) ?? "",
        url: "",
      },
    relatedCategory: getString(asRecord(record.relatedCategory).slug) as BrochureItem["relatedCategory"],
  };
};

export const mapHero = (value: unknown): HeroBlock | null => {
  const record = asRecord(value);
  const title = getString(record.title);

  if (!title) {
    return null;
  }

  return {
    eyebrow: getString(record.eyebrow),
    title,
    description: getString(record.description),
    backgroundImage: mapMedia(record.backgroundImage),
    primaryAction: mapLink(record.primaryAction),
    secondaryAction: mapLink(record.secondaryAction),
  };
};

export const mapBlocks = (value: unknown): PageBlock[] => {
  return asArray<Record<string, unknown>>(value).reduce<PageBlock[]>((blocks, block) => {
    const blockType = getString(block.blockType) ?? getString(block.slug);

    if (!blockType) {
      return blocks;
    }

    if (blockType === "rich-text") {
      blocks.push({
        type: "rich-text",
        title: getString(block.title),
        content: block.content ?? [],
      });
      return blocks;
    }

    if (blockType === "card-grid") {
      blocks.push({
        type: "card-grid",
        title: getString(block.title) ?? "",
        description: getString(block.description),
        items: asArray<Record<string, unknown>>(block.items).map((item) => ({
          title: getString(item.title) ?? "",
          description: getString(item.description) ?? "",
          href: getString(item.href),
          image: mapMedia(item.image),
        })),
      });
      return blocks;
    }

    if (blockType === "download-list") {
      blocks.push({
        type: "download-list",
        title: getString(block.title) ?? "",
        description: getString(block.description),
        items: asArray(block.items).map(mapDownloadFile),
      });
      return blocks;
    }

    if (blockType === "office-list") {
      blocks.push({
        type: "office-list",
        title: getString(block.title) ?? "",
        description: getString(block.description),
        items: asArray(block.items).map(mapOffice),
      });
      return blocks;
    }

    if (blockType === "leadership") {
      blocks.push({
        type: "leadership",
        title: getString(block.title) ?? "",
        description: getString(block.description),
        items: asArray(block.items).map(mapExecutive),
      });
      return blocks;
    }

    return blocks;
  }, []);
};

export const mapSiteSettings = (value: unknown): SiteSettings => {
  const record = asRecord(value);

  return {
    siteName: getString(record.siteName) ?? "Bank DP Taspen",
    siteTagline: getString(record.siteTagline),
    legalName: getString(record.legalName),
    defaultSeo: mapSeo(record.defaultSeo) ?? {},
    logo: mapMedia(record.logo),
    logoMark: mapMedia(record.logoMark),
    favicon: mapMedia(record.favicon),
    corporateAddress:
      getString(record.corporateAddress) ??
      "Jl. Raya Pd. Gede No.9, Jatirahayu, Kec. Pd. Melati, Kota Bekasi, Jawa Barat 17414",
    corporateEmail: getString(record.corporateEmail) ?? "info@bankdptaspen.co.id",
    corporatePhone: getString(record.corporatePhone) ?? "021-8467944",
    callCenter: getString(record.callCenter),
    whatsappNumber: getString(record.whatsappNumber),
    socialLinks: asArray(record.socialLinks)
      .map(mapLink)
      .filter((item): item is LinkItem => Boolean(item)),
  };
};

export const mapNavigation = (value: unknown): Navigation => {
  const record = asRecord(value);

  const primary = asArray<Record<string, unknown>>(record.primary).map<NavigationGroup>((group) => ({
    label: getString(group.label) ?? "",
    href: getString(group.href),
    children: asArray<Record<string, unknown>>(group.children)
      .map(mapLink)
      .filter((item): item is LinkItem => Boolean(item)),
  }));

  return {
    primary,
    utility: asArray(record.utility)
      .map(mapLink)
      .filter((item): item is LinkItem => Boolean(item)),
  };
};

export const mapFooter = (value: unknown): Footer => {
  const record = asRecord(value);

  return {
    aboutText: getString(record.aboutText),
    legalText: getString(record.legalText),
    columns: asArray<Record<string, unknown>>(record.columns).map((column) => ({
      title: getString(column.title) ?? "",
      links: asArray(column.links)
        .map(mapLink)
        .filter((item): item is LinkItem => Boolean(item)),
    })),
    badges: asArray<Record<string, unknown>>(record.badges).map((badge) => ({
      label: getString(badge.label) ?? "",
      description: getString(badge.description),
      image: mapMedia(badge.image),
    })),
  };
};

export const mapNewsArticle = (value: unknown): NewsArticle => {
  const record = asRecord(value);

  return {
    id: (record.id as string | number | undefined) ?? "",
    title: getString(record.title) ?? "",
    slug: getString(record.slug) ?? "",
    fullPath: getString(record.fullPath) ?? `/berita/${getString(record.slug) ?? ""}`,
    excerpt: getString(record.excerpt),
    publishedAt: getString(record.publishedAt) ?? new Date().toISOString(),
    coverImage: mapMedia(record.coverImage),
    body: record.body ?? [],
    seo: mapSeo(record.seo),
  };
};

export const mapPage = (value: unknown): Page => {
  const record = asRecord(value);

  return {
    id: (record.id as string | number | undefined) ?? "",
    title: getString(record.title) ?? "",
    slug: getString(record.slug) ?? "",
    fullPath: getString(record.fullPath) ?? "/",
    excerpt: getString(record.excerpt),
    pageType: (getString(record.pageType) as Page["pageType"]) ?? "generic",
    hero: mapHero(record.hero),
    body: record.body ?? [],
    blocks: mapBlocks(record.layout),
    attachments: asArray(record.attachments).map(mapDownloadFile),
    reportType: getString(record.reportType) as Page["reportType"],
    leadFormType: getString(record.leadFormType) as Page["leadFormType"],
    externalEmbedUrl: getString(record.externalEmbedUrl),
    relatedOffices: asArray(record.relatedOffices).map(mapOffice),
    relatedExecutives: asArray(record.relatedExecutives).map(mapExecutive),
    seo: mapSeo(record.seo),
  };
};

export const mapProduct = (value: unknown): Product => {
  const record = asRecord(value);
  const category = asRecord(record.category);

  return {
    id: (record.id as string | number | undefined) ?? "",
    title: getString(record.title) ?? "",
    slug: getString(record.slug) ?? "",
    fullPath: getString(record.fullPath) ?? "/",
    category: (getString(category.slug) as Product["category"]) ?? "kredit",
    summary: getString(record.summary) ?? "",
    excerpt: getString(record.summary),
    body: record.body ?? [],
    benefits: asArray<Record<string, unknown>>(record.benefits)
      .map((item) => getString(item.value))
      .filter((item): item is string => Boolean(item)),
    requirements: asArray<Record<string, unknown>>(record.requirements)
      .map((item) => getString(item.value))
      .filter((item): item is string => Boolean(item)),
    procedures: asArray<Record<string, unknown>>(record.procedures)
      .map((item) => getString(item.value))
      .filter((item): item is string => Boolean(item)),
    downloads: asArray(record.downloads).map(mapDownloadFile),
    brochures: asArray(record.brochures).map(mapBrochureItem),
    hero: null,
    seo: mapSeo(record.seo),
    cta: mapLink(record.callToAction),
    calculator: asRecord(record.calculator).enabled
      ? {
          enabled: true,
          title: getString(asRecord(record.calculator).title),
          description: getString(asRecord(record.calculator).description),
          amountLabel: getString(asRecord(record.calculator).amountLabel),
          amountPlaceholder: getString(asRecord(record.calculator).amountPlaceholder),
          termLabel: getString(asRecord(record.calculator).termLabel),
          options: asArray<Record<string, unknown>>(asRecord(record.calculator).options).map(
            (option) => ({
              label: getString(option.label) ?? "",
              value: getString(option.value) ?? "",
              interestRate: getNumber(option.interestRate),
            }),
          ),
        }
      : undefined,
  };
};

export const mapProductSummary = (value: unknown): ProductSummary => {
  const record = asRecord(value);

  return {
    id: (record.id as string | number | undefined) ?? "",
    title: getString(record.title) ?? "",
    slug: getString(record.slug) ?? "",
    fullPath: getString(record.fullPath) ?? "/",
    excerpt: getString(record.summary) ?? getString(record.excerpt),
    category: (getString(record.slug) as ProductSummary["category"]) ?? "kredit",
    featuredImage: mapMedia(record.featuredImage) ?? mapMedia(record.hero),
    seo: mapSeo(record.seo),
    hero: mapHero(record.hero),
  };
};

export const mapOffice = (value: unknown): Office => {
  const record = asRecord(value);

  return {
    id: (record.id as string | number | undefined) ?? "",
    name: getString(record.name) ?? "",
    slug: getString(record.slug) ?? "",
    address: getString(record.address) ?? "",
    city: getString(record.city) ?? "",
    province: getString(record.province) ?? "",
    phone: getString(record.phone),
    latitude: getNumber(record.latitude),
    longitude: getNumber(record.longitude),
    mapUrl: getString(record.mapUrl),
    isHeadOffice: Boolean(record.isHeadOffice),
  };
};

export const mapExecutive = (value: unknown): ExecutiveProfile => {
  const record = asRecord(value);

  return {
    id: (record.id as string | number | undefined) ?? "",
    name: getString(record.name) ?? "",
    slug: getString(record.slug) ?? "",
    role: getString(record.role) ?? "",
    tenure: getString(record.tenure),
    biography: record.biography ?? [],
    photo: mapMedia(record.photo),
  };
};

export const mapHomepage = (value: unknown): HomePage => {
  const record = asRecord(value);

  return {
    hero: mapHero(record.hero) ?? {
      title: "Bank DP Taspen",
    },
    quickLinks: asArray(record.quickLinks)
      .map(mapLink)
      .filter((item): item is LinkItem => Boolean(item)),
    featuredCategories: asArray(record.featuredCategories).map(mapProductSummary),
    featuredNews: asArray(record.featuredNews).map(mapNewsArticle),
    trustStatement: {
      title: getString(asRecord(record.trustStatement).title) ?? "Pelayanan Bank DP Taspen",
      description:
        getString(asRecord(record.trustStatement).description) ??
        "Layanan resmi perusahaan untuk nasabah, pensiunan, dan kebutuhan informasi korporasi.",
      image: mapMedia(asRecord(record.trustStatement).image),
    },
    serviceBanner: getString(asRecord(record.serviceBanner).title)
      ? {
          title: getString(asRecord(record.serviceBanner).title) ?? "",
          image: mapMedia(asRecord(record.serviceBanner).image),
        }
      : undefined,
    seo: mapSeo(record.seo),
  };
};
