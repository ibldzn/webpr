import { notFound } from "next/navigation";

import { Breadcrumbs } from "../../../components/Breadcrumbs";
import { RichText } from "../../../components/RichText";
import { getNewsBySlug, getSiteSettings } from "../../../lib/cms/client";
import { buildMetadata } from "../../../lib/seo/metadata";
import { buildArticleSchema, buildBreadcrumbSchema } from "../../../lib/seo/schema";
import { formatDate } from "../../../lib/utils/format";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const [settings, article] = await Promise.all([getSiteSettings(), getNewsBySlug(slug)]);

  if (!article) {
    return {};
  }

  return buildMetadata({
    title: article.title,
    seo: article.seo,
    pathname: `/berita/${slug}`,
    settings,
    descriptionFallback: article.excerpt,
  });
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Beranda", href: "/" },
    { label: "Berita", href: "/berita" },
    { label: article.title, href: `/berita/${slug}` },
  ];

  return (
    <div className="space-y-8">
      <Breadcrumbs items={breadcrumbs} />
      <section className="panel p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">{formatDate(article.publishedAt)}</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-brand-navy">{article.title}</h1>
        {article.excerpt ? <p className="mt-4 text-base leading-8 text-brand-ink/75">{article.excerpt}</p> : null}
      </section>
      <section className="panel p-8">
        <RichText value={article.body} />
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([buildArticleSchema(article), buildBreadcrumbSchema(breadcrumbs.map((item) => ({
            name: item.label,
            path: item.href,
          }))) ]).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
    </div>
  );
}
