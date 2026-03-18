import path from "node:path";
import { fileURLToPath } from "node:url";

import { sampleSeedData } from "@bank-dptaspen/shared";
import { getPayload } from "payload";

import config from "../../apps/cms/payload.config";

type PayloadInstance = Awaited<ReturnType<typeof getPayload>>;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetDir = path.resolve(__dirname, "assets");

const publishedStatus = {
  _status: "published" as const,
};

const seedContext = {
  skipAudit: true,
};

const findByField = async (
  payload: PayloadInstance,
  collection: string,
  field: string,
  value: string,
) => {
  const result = await payload.find({
    collection,
    where: {
      [field]: {
        equals: value,
      },
    },
    limit: 1,
    depth: 0,
    draft: true,
    overrideAccess: true,
  });

  return result.docs[0];
};

const upsertDocument = async (
  payload: PayloadInstance,
  args: {
    collection: string;
    field: string;
    value: string;
    data: Record<string, unknown>;
    fileName?: string;
  },
) => {
  const existing = await findByField(payload, args.collection, args.field, args.value);
  const filePath = args.fileName ? path.join(assetDir, args.fileName) : undefined;

  if (existing?.id) {
    return payload.update({
      collection: args.collection,
      id: existing.id,
      data: args.data,
      filePath,
      depth: 0,
      draft: false,
      overrideAccess: true,
      context: seedContext,
    });
  }

  return payload.create({
    collection: args.collection,
    data: args.data,
    filePath,
    depth: 0,
    draft: false,
    overrideAccess: true,
    context: seedContext,
  });
};

const seedSuperAdmin = async (payload: PayloadInstance) => {
  const email = process.env.SEED_SUPER_ADMIN_EMAIL;
  const password = process.env.SEED_SUPER_ADMIN_PASSWORD;

  if (!email || !password) {
    return;
  }

  const existing = await findByField(payload, "users", "email", email);

  if (existing?.id) {
    await payload.update({
      collection: "users",
      id: existing.id,
      data: {
        email,
        password,
        name: "Seed Super Admin",
        role: "super-admin",
      },
      overrideAccess: true,
      context: seedContext,
    });
    return;
  }

  await payload.create({
    collection: "users",
    data: {
      email,
      password,
      name: "Seed Super Admin",
      role: "super-admin",
    },
    overrideAccess: true,
    context: seedContext,
  });
};

const mapHero = (
  hero:
    | {
        eyebrow?: string;
        title: string;
        description?: string;
        backgroundImageKey?: string;
        primaryAction?: {
          label: string;
          href: string;
        };
        secondaryAction?: {
          label: string;
          href: string;
        };
      }
    | undefined,
  mediaIds: Map<string, string | number>,
) => {
  if (!hero) {
    return undefined;
  }

  return {
    eyebrow: hero.eyebrow,
    title: hero.title,
    description: hero.description,
    backgroundImage: hero.backgroundImageKey ? mediaIds.get(hero.backgroundImageKey) : undefined,
    primaryAction: hero.primaryAction,
    secondaryAction: hero.secondaryAction,
  };
};

const main = async () => {
  const payload = await getPayload({ config });

  await seedSuperAdmin(payload);

  const mediaIds = new Map<string, string | number>();
  for (const item of sampleSeedData.mediaAssets) {
    const doc = await upsertDocument(payload, {
      collection: "media",
      field: "alt",
      value: item.alt,
      fileName: item.fileName,
      data: {
        alt: item.alt,
        caption: item.caption,
      },
    });
    mediaIds.set(item.key, doc.id);
  }

  const downloadIds = new Map<string, string | number>();
  for (const item of sampleSeedData.downloadFiles) {
    const doc = await upsertDocument(payload, {
      collection: "download-files",
      field: "slug",
      value: item.slug,
      fileName: item.fileName,
      data: {
        ...publishedStatus,
        title: item.title,
        slug: item.slug,
        description: item.description,
        category: item.category,
        publishedAt: item.publishedAt,
        externalSourceUrl: item.externalSourceUrl,
      },
    });
    downloadIds.set(item.key, doc.id);
  }

  const officeIds = new Map<string, string | number>();
  for (const office of sampleSeedData.offices) {
    const doc = await upsertDocument(payload, {
      collection: "offices",
      field: "slug",
      value: office.slug,
      data: {
        ...publishedStatus,
        ...office,
      },
    });
    officeIds.set(office.slug, doc.id);
  }

  const executiveIds = new Map<string, string | number>();
  for (const executive of sampleSeedData.executives) {
    const doc = await upsertDocument(payload, {
      collection: "executives",
      field: "slug",
      value: executive.slug,
      data: {
        ...publishedStatus,
        name: executive.name,
        slug: executive.slug,
        role: executive.role,
        tenure: executive.tenure,
        photo: executive.photoKey ? mediaIds.get(executive.photoKey) : undefined,
        biography: executive.biography,
        sortOrder: executive.sortOrder ?? 0,
      },
    });
    executiveIds.set(executive.slug, doc.id);
  }

  const categoryIds = new Map<string, string | number>();
  for (const category of sampleSeedData.categories) {
    const doc = await upsertDocument(payload, {
      collection: "product-categories",
      field: "slug",
      value: category.slug,
      data: {
        ...publishedStatus,
        title: category.title,
        slug: category.slug,
        fullPath: category.fullPath,
        legacySourceUrl: `https://bankdptaspen.co.id${category.fullPath}`,
        summary: category.summary,
        body: category.body,
        hero: mapHero(category.hero, mediaIds),
        showOnHomepage: category.showOnHomepage ?? true,
        sortOrder: category.sortOrder ?? 0,
      },
    });
    categoryIds.set(category.slug, doc.id);
  }

  const brochureIds = new Map<string, string | number>();
  for (const brochure of sampleSeedData.brochures) {
    const doc = await upsertDocument(payload, {
      collection: "brochure-items",
      field: "slug",
      value: brochure.slug,
      data: {
        ...publishedStatus,
        title: brochure.title,
        slug: brochure.slug,
        summary: brochure.summary,
        image: mediaIds.get(brochure.imageKey),
        relatedCategory: brochure.relatedCategory ? categoryIds.get(brochure.relatedCategory) : undefined,
        sortOrder: brochure.sortOrder ?? 0,
      },
    });
    brochureIds.set(brochure.slug, doc.id);
  }

  const newsIds = new Map<string, string | number>();
  for (const article of sampleSeedData.news) {
    const doc = await upsertDocument(payload, {
      collection: "news",
      field: "slug",
      value: article.slug,
      data: {
        ...publishedStatus,
        title: article.title,
        slug: article.slug,
        fullPath: article.fullPath,
        legacySourceUrl: article.legacySourceUrl,
        excerpt: article.excerpt,
        coverImage: article.coverImageKey ? mediaIds.get(article.coverImageKey) : undefined,
        publishedAt: article.publishedAt,
        body: article.body,
        categories: article.categories?.map((value) => ({ value })),
        tags: article.tags?.map((value) => ({ value })),
      },
    });
    newsIds.set(article.slug, doc.id);
  }

  for (const product of sampleSeedData.products) {
    await upsertDocument(payload, {
      collection: "products-services",
      field: "slug",
      value: product.slug,
      data: {
        ...publishedStatus,
        title: product.title,
        slug: product.slug,
        fullPath: product.fullPath,
        legacySourceUrl: `https://bankdptaspen.co.id${product.fullPath}`,
        category: categoryIds.get(product.category),
        summary: product.summary,
        featuredImage: product.featuredImageKey ? mediaIds.get(product.featuredImageKey) : undefined,
        body: product.body,
        benefits: product.benefits.map((value) => ({ value })),
        requirements: product.requirements.map((value) => ({ value })),
        procedures: product.procedures?.map((value) => ({ value })),
        calculator: product.calculator,
        callToAction: product.callToAction,
        brochures: product.brochures?.map((slug) => brochureIds.get(slug)),
        downloads: product.downloads?.map((key) => downloadIds.get(key)),
        sortOrder: product.sortOrder ?? 0,
      },
    });
  }

  const pageIds = new Map<string, string | number>();
  for (const page of sampleSeedData.pages) {
    const doc = await upsertDocument(payload, {
      collection: "pages",
      field: "slug",
      value: page.slug,
      data: {
        ...publishedStatus,
        title: page.title,
        slug: page.slug,
        fullPath: page.fullPath,
        legacySourceUrl: page.legacySourceUrl,
        pageType: page.pageType,
        excerpt: page.excerpt,
        hero: mapHero(page.hero, mediaIds),
        body: page.body,
        layout: page.layout?.map((block) => {
          if (block.blockType === "download-list") {
            return {
              ...block,
              items: block.items.map((key) => downloadIds.get(key)),
            };
          }

          if (block.blockType === "office-list") {
            return {
              ...block,
              items: block.items.map((slug) => officeIds.get(slug)),
            };
          }

          if (block.blockType === "leadership") {
            return {
              ...block,
              items: block.items.map((slug) => executiveIds.get(slug)),
            };
          }

          return block;
        }),
        attachments: page.attachments?.map((key) => downloadIds.get(key)),
        reportType: page.reportType,
        leadFormType: page.leadFormType,
        externalEmbedUrl: page.externalEmbedUrl,
        relatedOffices: page.relatedOffices?.map((slug) => officeIds.get(slug)),
        relatedExecutives: page.relatedExecutives?.map((slug) => executiveIds.get(slug)),
        sortOrder: page.sortOrder ?? 0,
      },
    });
    pageIds.set(page.slug, doc.id);
  }

  for (const report of sampleSeedData.reports) {
    await upsertDocument(payload, {
      collection: "reports",
      field: "slug",
      value: report.slug,
      data: {
        ...publishedStatus,
        title: report.title,
        slug: report.slug,
        type: report.type,
        summary: report.summary,
        publishedAt: report.publishedAt,
        periodLabel: report.periodLabel,
        file: downloadIds.get(report.fileKey),
        thumbnail: report.thumbnailKey ? mediaIds.get(report.thumbnailKey) : undefined,
        relatedPage: report.relatedPageSlug ? pageIds.get(report.relatedPageSlug) : undefined,
      },
    });
  }

  for (const posting of sampleSeedData.careerPostings) {
    await upsertDocument(payload, {
      collection: "career-postings",
      field: "slug",
      value: posting.slug,
      data: {
        ...publishedStatus,
        ...posting,
      },
    });
  }

  for (const redirect of sampleSeedData.redirects) {
    await upsertDocument(payload, {
      collection: "redirects",
      field: "from",
      value: redirect.from,
      data: redirect,
    });
  }

  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      ...sampleSeedData.siteSettings,
      logo: mediaIds.get("logo"),
      logoMark: mediaIds.get("logo-mark"),
      favicon: mediaIds.get("logo-mark"),
    },
    draft: false,
    overrideAccess: true,
    context: seedContext,
  });

  await payload.updateGlobal({
    slug: "seo-defaults",
    data: sampleSeedData.seoDefaults,
    draft: false,
    overrideAccess: true,
    context: seedContext,
  });

  await payload.updateGlobal({
    slug: "announcement-bar",
    data: sampleSeedData.announcementBar,
    draft: false,
    overrideAccess: true,
    context: seedContext,
  });

  await payload.updateGlobal({
    slug: "contact-settings",
    data: sampleSeedData.contactSettings,
    draft: false,
    overrideAccess: true,
    context: seedContext,
  });

  await payload.updateGlobal({
    slug: "primary-navigation",
    data: sampleSeedData.navigation,
    draft: false,
    overrideAccess: true,
    context: seedContext,
  });

  await payload.updateGlobal({
    slug: "footer",
    data: sampleSeedData.footer,
    draft: false,
    overrideAccess: true,
    context: seedContext,
  });

  await payload.updateGlobal({
    slug: "homepage",
    data: {
      hero: mapHero(sampleSeedData.homepage.hero, mediaIds),
      quickLinks: sampleSeedData.homepage.quickLinks,
      featuredCategories: sampleSeedData.homepage.featuredCategories.map((slug) => categoryIds.get(slug)),
      featuredNews: sampleSeedData.homepage.featuredNews.map((slug) => newsIds.get(slug)),
      trustStatement: {
        title: sampleSeedData.homepage.trustStatement.title,
        description: sampleSeedData.homepage.trustStatement.description,
        image: sampleSeedData.homepage.trustStatement.imageKey
          ? mediaIds.get(sampleSeedData.homepage.trustStatement.imageKey)
          : undefined,
      },
      serviceBanner: {
        title: sampleSeedData.homepage.serviceBanner.title,
        image: sampleSeedData.homepage.serviceBanner.imageKey
          ? mediaIds.get(sampleSeedData.homepage.serviceBanner.imageKey)
          : undefined,
      },
      seo: sampleSeedData.homepage.seo,
    },
    draft: false,
    overrideAccess: true,
    context: seedContext,
  });

  console.log("Seed complete.");
  console.log(`Media assets: ${mediaIds.size}`);
  console.log(`Download files: ${downloadIds.size}`);
  console.log(`Offices: ${officeIds.size}`);
  console.log(`Executives: ${executiveIds.size}`);
  console.log(`Categories: ${categoryIds.size}`);
  console.log(`News: ${newsIds.size}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
