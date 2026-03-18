import Link from "next/link";

import { ArticleCard } from "../../../components/Cards";
import { getNewsList, getSiteSettings } from "../../../lib/cms/client";
import { buildMetadata } from "../../../lib/seo/metadata";

export async function generateMetadata() {
  const settings = await getSiteSettings();

  return buildMetadata({
    title: "Berita",
    pathname: "/berita",
    settings,
    descriptionFallback: "Kumpulan berita, artikel, dan pengumuman resmi Bank DP Taspen.",
  });
}

export default async function NewsListingPage() {
  const articles = await getNewsList();

  return (
    <div className="space-y-8">
      <section className="panel p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">Publikasi</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-brand-navy">Berita dan pengumuman</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-brand-ink/75">
          Informasi resmi perusahaan, kegiatan korporasi, pengumuman strategis, dan publikasi layanan terbaru.
        </p>
      </section>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.fullPath} article={article} />
        ))}
      </div>

      <div className="text-sm text-brand-ink/60">
        Jalur alternatif: beberapa berita lama masih dapat diakses melalui URL arsip berbasis tanggal dari website sebelumnya.
      </div>

      <Link className="text-sm font-semibold text-brand-royal hover:text-brand-gold" href="/">
        Kembali ke beranda
      </Link>
    </div>
  );
}
