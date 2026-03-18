import { notFound, redirect } from "next/navigation";

import { Breadcrumbs } from "../../components/Breadcrumbs";
import { CategoryTemplate, PageTemplate, ProductTemplate } from "../../components/PageTemplates";
import { RichText } from "../../components/RichText";
import {
  getExecutives,
  getNewsByLegacyPath,
  getOffices,
  getPageByPath,
  getProductByPath,
  getProductCategoryByPath,
  getProductsByCategory,
  getRedirect,
  getSiteSettings,
} from "../../lib/cms/client";
import { buildMetadata } from "../../lib/seo/metadata";
import { buildArticleSchema, buildBreadcrumbSchema } from "../../lib/seo/schema";
import { formatDate } from "../../lib/utils/format";

type CatchAllProps = {
  params: Promise<{
    slug: string[];
  }>;
};

const resolvePathname = (segments: string[]) => `/${segments.join("/")}/`;

const buildCrumbs = (title: string, pathname: string) => {
  const parts = pathname.split("/").filter(Boolean);

  return [
    { label: "Beranda", href: "/" },
    ...parts.map((_, index) => {
      const href = `/${parts.slice(0, index + 1).join("/")}/`;
      return {
        label: index === parts.length - 1 ? title : (parts[index] ?? "").replace(/-/g, " "),
        href,
      };
    }),
  ];
};

export async function generateMetadata({ params }: CatchAllProps) {
  const { slug } = await params;
  const pathname = resolvePathname(slug);
  const [settings, page, category, product, article] = await Promise.all([
    getSiteSettings(),
    getPageByPath(pathname),
    getProductCategoryByPath(pathname),
    getProductByPath(pathname),
    getNewsByLegacyPath(pathname),
  ]);

  const content = article ?? product ?? category ?? page;

  if (!content) {
    return {};
  }

  return buildMetadata({
    title: content.title,
    seo: content.seo,
    pathname,
    settings,
    descriptionFallback: content.excerpt,
  });
}

export default async function CatchAllPage({ params }: CatchAllProps) {
  const { slug } = await params;
  const pathname = resolvePathname(slug);

  if (pathname === "/index/") {
    redirect("/");
  }

  const redirectRule = await getRedirect(pathname);

  if (redirectRule?.to) {
    redirect(redirectRule.to as string);
  }

  const [page, category, product, legacyArticle] = await Promise.all([
    getPageByPath(pathname),
    getProductCategoryByPath(pathname),
    getProductByPath(pathname),
    getNewsByLegacyPath(pathname),
  ]);

  if (legacyArticle) {
    const breadcrumbs = buildCrumbs(legacyArticle.title, pathname);

    return (
      <div className="space-y-8">
        <Breadcrumbs items={breadcrumbs.map((item) => ({ label: item.label, href: item.href }))} />
        <section className="panel p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            Arsip berita • {formatDate(legacyArticle.publishedAt)}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-brand-navy">{legacyArticle.title}</h1>
          {legacyArticle.excerpt ? (
            <p className="mt-4 text-base leading-8 text-brand-ink/75">{legacyArticle.excerpt}</p>
          ) : null}
        </section>
        <section className="panel p-8">
          <RichText value={legacyArticle.body} />
        </section>
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              buildArticleSchema(legacyArticle),
              buildBreadcrumbSchema(breadcrumbs.map((item) => ({ name: item.label, path: item.href }))),
            ]).replace(/</g, "\\u003c"),
          }}
          type="application/ld+json"
        />
      </div>
    );
  }

  if (product) {
    const breadcrumbs = buildCrumbs(product.title, pathname);
    return (
      <div className="space-y-8">
        <Breadcrumbs items={breadcrumbs} />
        <ProductTemplate product={product} />
      </div>
    );
  }

  if (category) {
    const products = await getProductsByCategory(category.id);
    const breadcrumbs = buildCrumbs(category.title, pathname);
    return (
      <div className="space-y-8">
        <Breadcrumbs items={breadcrumbs} />
        <CategoryTemplate category={category} products={products} />
      </div>
    );
  }

  if (page) {
    const [offices, executives] = await Promise.all([
      page.pageType === "contact" ? getOffices() : Promise.resolve([]),
      page.pageType === "company" ? getExecutives() : Promise.resolve([]),
    ]);
    const breadcrumbs = buildCrumbs(page.title, pathname);
    return (
      <div className="space-y-8">
        <Breadcrumbs items={breadcrumbs} />
        <PageTemplate executives={executives} offices={offices} page={page} />
      </div>
    );
  }

  notFound();
}
