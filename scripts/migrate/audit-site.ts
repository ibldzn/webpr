import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE_URL = "https://bankdptaspen.co.id";
const OUTPUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "output");

const fetchText = async (url: string) => {
  const response = await fetch(url, {
    headers: {
      "user-agent": "BankDPTaspenMigrationAudit/1.0",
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

const pickTitle = (html: string) => html.match(/<title>(.*?)<\/title>/i)?.[1]?.trim();

const pickMeta = (html: string, name: string) => {
  const byName = new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']+)["']`, "i");
  const byProperty = new RegExp(`<meta[^>]+property=["']${name}["'][^>]+content=["']([^"']+)["']`, "i");
  return html.match(byName)?.[1]?.trim() ?? html.match(byProperty)?.[1]?.trim();
};

const pickH1 = (html: string) => stripTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "");

const pickNavLabels = (html: string) => {
  const candidates = Array.from(html.matchAll(/<a[^>]+href=["']https:\/\/bankdptaspen\.co\.id\/[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi))
    .map((match) => stripTags(match[1]))
    .filter(Boolean);

  return Array.from(new Set(candidates)).slice(0, 24);
};

const pickDownloads = (html: string) =>
  Array.from(
    html.matchAll(
      /href=["'](https:\/\/bankdptaspen\.co\.id\/[^"']+\.(?:pdf|docx?|xlsx?|pptx?|jpg|jpeg|png|zip))["']/gi,
    ),
  ).map((match) => match[1]);

const pickForms = (html: string) =>
  Array.from(html.matchAll(/<form\b/gi)).length;

const main = async () => {
  const [pageSitemapXml, postSitemapXml, homepageHtml] = await Promise.all([
    fetchText(`${BASE_URL}/page-sitemap.xml`),
    fetchText(`${BASE_URL}/post-sitemap.xml`),
    fetchText(`${BASE_URL}/`),
  ]);

  const pages = parseLocTags(pageSitemapXml);
  const posts = parseLocTags(postSitemapXml);

  const representativePages = [
    `${BASE_URL}/kontak/`,
    `${BASE_URL}/pengurus/`,
    `${BASE_URL}/brosur/`,
    `${BASE_URL}/formulir-kredit/`,
    `${BASE_URL}/whistle-blowing-system/`,
  ];

  const representativeHtml = await Promise.all(
    representativePages.map(async (url) => ({
      url,
      html: await fetchText(url),
    })),
  );

  const report = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    counts: {
      pages: pages.length,
      posts: posts.length,
      formPages: pages.filter((url) => /formulir|whistle-blowing-system/i.test(url)).length,
      contactPages: pages.filter((url) => /kontak/i.test(url)).length,
    },
    homepage: {
      title: pickTitle(homepageHtml),
      metaDescription: pickMeta(homepageHtml, "description"),
      h1: pickH1(homepageHtml),
      navigationLabels: pickNavLabels(homepageHtml),
      downloadLinks: pickDownloads(homepageHtml),
    },
    sitemaps: {
      pages,
      posts,
    },
    representativeChecks: representativeHtml.map(({ url, html }) => ({
      url,
      title: pickTitle(html),
      metaDescription: pickMeta(html, "description"),
      h1: pickH1(html),
      formCount: pickForms(html),
      downloadCount: pickDownloads(html).length,
      hasCanonical: /rel=["']canonical["']/i.test(html),
      hasBreadcrumbMarkup: /breadcrumb/i.test(html),
    })),
    migrationNotes: [
      "Audit script only fetches bankdptaspen.co.id and its XML sitemaps.",
      "Representative checks help confirm presence of forms, downloads, canonical links, and breadcrumb traces.",
      "Detailed office, brochure, and executive extraction still requires manual review because the vendor markup is inconsistent.",
      "Use import-site.ts to generate normalized JSON and optionally stage pages/posts into Payload as drafts.",
    ],
  };

  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(
    path.join(OUTPUT_DIR, "audit-report.json"),
    JSON.stringify(report, null, 2),
    "utf8",
  );

  console.log(`Audit complete. Report written to ${path.join(OUTPUT_DIR, "audit-report.json")}`);
  console.log(`Pages: ${pages.length}`);
  console.log(`Posts: ${posts.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
