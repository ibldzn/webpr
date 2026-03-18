import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { getPayload } from "payload";

import config from "../../apps/cms/payload.config";

const BASE_URL = "https://bankdptaspen.co.id";
const OUTPUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "output");

type ImportedEntry = {
  sourceUrl: string;
  path: string;
  slug: string;
  title: string;
  metaDescription?: string;
  h1?: string;
  canonicalUrl?: string;
  contentHtml: string;
  excerpt?: string;
  downloads: string[];
  images: string[];
  formCount: number;
  publishedAt?: string;
  manualReview: string[];
};

const fetchText = async (url: string) => {
  const response = await fetch(url, {
    headers: {
      "user-agent": "BankDPTaspenMigrationImport/1.0",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  return response.text();
};

const parseLocTags = (xml: string) =>
  Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((match) => match[1].trim());

const stripTags = (value: string) =>
  value
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const toLexicalRichText = (value: string) => {
  const paragraphs = value
    .split(/\n{2,}/)
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    root: {
      type: "root",
      children: (paragraphs.length ? paragraphs : [value]).map((text) => ({
        type: "paragraph",
        direction: "ltr",
        format: "",
        indent: 0,
        textFormat: 0,
        textStyle: "",
        version: 1,
        children: [
          {
            type: "text",
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: text.trim(),
            version: 1,
          },
        ],
      })),
      direction: "ltr",
      format: "",
      indent: 0,
      version: 1,
    },
  };
};

const pickMeta = (html: string, name: string) => {
  const byName = new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']+)["']`, "i");
  const byProperty = new RegExp(`<meta[^>]+property=["']${name}["'][^>]+content=["']([^"']+)["']`, "i");
  return html.match(byName)?.[1]?.trim() ?? html.match(byProperty)?.[1]?.trim();
};

const pickTitle = (html: string) => stripTags(html.match(/<title>(.*?)<\/title>/i)?.[1] ?? "");
const pickH1 = (html: string) => stripTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "");
const pickCanonical = (html: string) =>
  html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1]?.trim();

const extractMainHtml = (html: string) => {
  const candidates = [
    /<div[^>]+class=["'][^"']*et_pb_post_content[^"']*["'][^>]*>([\s\S]*?)<\/div>\s*<\/article>/i,
    /<article[\s\S]*?<div[^>]+class=["'][^"']*entry-content[^"']*["'][^>]*>([\s\S]*?)<\/div>[\s\S]*?<\/article>/i,
    /<main[^>]*>([\s\S]*?)<\/main>/i,
  ];

  for (const pattern of candidates) {
    const match = html.match(pattern);
    if (match?.[1]) {
      return match[1].trim();
    }
  }

  return "";
};

const extractDownloads = (html: string) =>
  Array.from(
    html.matchAll(
      /href=["'](https:\/\/bankdptaspen\.co\.id\/[^"']+\.(?:pdf|docx?|xlsx?|pptx?|jpg|jpeg|png|zip))["']/gi,
    ),
  ).map((match) => match[1]);

const extractImages = (html: string) =>
  Array.from(html.matchAll(/src=["'](https:\/\/bankdptaspen\.co\.id\/[^"']+)["']/gi)).map(
    (match) => match[1],
  );

const normalizePath = (url: string) => {
  const pathname = new URL(url).pathname.replace(/\/+/g, "/");
  if (pathname === "/") {
    return "/";
  }

  return pathname.endsWith("/") ? pathname : `${pathname}/`;
};

const slugFromPath = (pathname: string) => {
  const cleaned = pathname.replace(/^\/|\/$/g, "");
  return cleaned.split("/").filter(Boolean).pop() ?? "home";
};

const classifyPageType = (pathname: string) => {
  if (pathname.includes("whistle-blowing-system")) {
    return "wbs";
  }
  if (pathname.includes("formulir-")) {
    return "lead-form";
  }
  if (pathname.includes("kontak")) {
    return "contact";
  }
  if (pathname.includes("karir")) {
    return "career";
  }
  if (pathname.includes("audit") || pathname.includes("gcg") || pathname.includes("laporan") || pathname.includes("legalitas")) {
    return "report";
  }
  if (
    pathname.includes("sekilas") ||
    pathname.includes("visi") ||
    pathname.includes("pengurus") ||
    pathname.includes("struktur") ||
    pathname.includes("penghargaan")
  ) {
    return "company";
  }
  return "generic";
};

const buildEntry = async (url: string): Promise<ImportedEntry> => {
  const html = await fetchText(url);
  const pathname = normalizePath(url);
  const title = pickTitle(html);
  const h1 = pickH1(html);
  const contentHtml = extractMainHtml(html);
  const excerpt =
    pickMeta(html, "description") ??
    stripTags(contentHtml).slice(0, 220) ||
    undefined;

  const manualReview: string[] = [];
  if (!contentHtml || stripTags(contentHtml).length < 120) {
    manualReview.push("Konten utama terlalu pendek atau gagal diekstrak otomatis.");
  }
  if (/demo|sample|test-form/i.test(contentHtml)) {
    manualReview.push("Terdapat indikasi konten legacy/demo yang harus dibersihkan.");
  }
  if (/calculator|simulasi/i.test(contentHtml)) {
    manualReview.push("Halaman memuat simulasi/kalkulator dan perlu QA logika bisnis.");
  }
  if (/pengurus|kontak|brosur/i.test(pathname)) {
    manualReview.push("Halaman ini kemungkinan membutuhkan normalisasi relasional manual.");
  }

  return {
    sourceUrl: url,
    path: pathname,
    slug: slugFromPath(pathname),
    title: h1 || title,
    metaDescription: pickMeta(html, "description"),
    h1,
    canonicalUrl: pickCanonical(html),
    contentHtml,
    excerpt,
    downloads: extractDownloads(html),
    images: extractImages(html),
    formCount: Array.from(html.matchAll(/<form\b/gi)).length,
    publishedAt:
      pickMeta(html, "article:published_time") ??
      pickMeta(html, "og:updated_time") ??
      undefined,
    manualReview,
  };
};

const upsertDraft = async (
  payload: Awaited<ReturnType<typeof getPayload>>,
  collection: "pages" | "news",
  field: "fullPath" | "slug",
  value: string,
  data: Record<string, unknown>,
) => {
  const existing = await payload.find({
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

  if (existing.docs[0]?.id) {
    return payload.update({
      collection,
      id: existing.docs[0].id,
      data,
      draft: true,
      overrideAccess: true,
      context: {
        skipAudit: true,
      },
    });
  }

  return payload.create({
    collection,
    data,
    draft: true,
    overrideAccess: true,
    context: {
      skipAudit: true,
    },
  });
};

const main = async () => {
  const [pageSitemapXml, postSitemapXml] = await Promise.all([
    fetchText(`${BASE_URL}/page-sitemap.xml`),
    fetchText(`${BASE_URL}/post-sitemap.xml`),
  ]);

  const pageUrls = parseLocTags(pageSitemapXml);
  const postUrls = parseLocTags(postSitemapXml);

  const pages: ImportedEntry[] = [];
  for (const url of pageUrls) {
    pages.push(await buildEntry(url));
  }

  const news: ImportedEntry[] = [];
  for (const url of postUrls) {
    news.push(await buildEntry(url));
  }

  const report = {
    generatedAt: new Date().toISOString(),
    source: BASE_URL,
    pages,
    news,
    reviewSummary: {
      pagesNeedingManualReview: pages.filter((item) => item.manualReview.length > 0).length,
      newsNeedingManualReview: news.filter((item) => item.manualReview.length > 0).length,
    },
  };

  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(
    path.join(OUTPUT_DIR, "import-source.json"),
    JSON.stringify(report, null, 2),
    "utf8",
  );

  if (process.env.IMPORT_WRITE === "true") {
    const payload = await getPayload({ config });

    for (const page of pages) {
      await upsertDraft(payload, "pages", "fullPath", page.path, {
        title: page.title,
        slug: page.slug,
        fullPath: page.path,
        legacySourceUrl: page.sourceUrl,
        pageType: classifyPageType(page.path),
        excerpt: page.excerpt,
        body: toLexicalRichText(stripTags(page.contentHtml)),
        seo: {
          title: page.title,
          description: page.metaDescription,
          canonicalUrl: page.canonicalUrl,
        },
      });
    }

    for (const article of news) {
      const fullPath = article.path.startsWith("/berita/")
        ? article.path
        : `/berita/${article.slug}/`;

      await upsertDraft(payload, "news", "slug", article.slug, {
        title: article.title,
        slug: article.slug,
        fullPath,
        legacySourceUrl: article.sourceUrl,
        excerpt: article.excerpt,
        publishedAt: article.publishedAt ?? new Date().toISOString(),
        body: toLexicalRichText(stripTags(article.contentHtml)),
        seo: {
          title: article.title,
          description: article.metaDescription,
          canonicalUrl: article.canonicalUrl,
        },
      });
    }

    console.log("Draft import into Payload completed.");
  }

  console.log(`Normalized import data written to ${path.join(OUTPUT_DIR, "import-source.json")}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
