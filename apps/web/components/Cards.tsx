import Link from "next/link";

import type { NewsArticle, Office, Product, ProductSummary } from "@bank-dptaspen/shared";

import { formatDate } from "../lib/utils/format";

export const ProductCard = ({ product }: { product: ProductSummary | Product }) => {
  return (
    <article className="panel h-full p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
        Produk & Layanan
      </p>
      <h3 className="mt-4 text-2xl font-semibold text-brand-navy">{product.title}</h3>
      {product.excerpt ? (
        <p className="mt-3 text-sm leading-7 text-brand-ink/75">{product.excerpt}</p>
      ) : null}
      <Link className="mt-6 inline-flex text-sm font-semibold text-brand-royal hover:text-brand-gold" href={product.fullPath}>
        Lihat detail
      </Link>
    </article>
  );
};

export const ArticleCard = ({ article }: { article: NewsArticle }) => {
  return (
    <article className="panel h-full p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
        {formatDate(article.publishedAt)}
      </p>
      <h3 className="mt-4 text-2xl font-semibold text-brand-navy">{article.title}</h3>
      {article.excerpt ? (
        <p className="mt-3 text-sm leading-7 text-brand-ink/75">{article.excerpt}</p>
      ) : null}
      <Link className="mt-6 inline-flex text-sm font-semibold text-brand-royal hover:text-brand-gold" href={article.fullPath}>
        Baca berita
      </Link>
    </article>
  );
};

export const OfficeCard = ({ office }: { office: Office }) => {
  return (
    <article className="panel h-full p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold text-brand-navy">{office.name}</h3>
        {office.isHeadOffice ? (
          <span className="rounded-full bg-brand-gold/15 px-3 py-1 text-xs font-semibold text-brand-gold">
            Kantor Pusat
          </span>
        ) : null}
      </div>
      <p className="mt-4 text-sm leading-7 text-brand-ink/75">{office.address}</p>
      <p className="mt-2 text-sm text-brand-ink/70">
        {office.city}, {office.province}
      </p>
      {office.phone ? <p className="mt-4 text-sm font-semibold text-brand-royal">{office.phone}</p> : null}
      {office.mapUrl ? (
        <Link className="mt-4 inline-flex text-sm font-semibold text-brand-royal hover:text-brand-gold" href={office.mapUrl}>
          Buka peta
        </Link>
      ) : null}
    </article>
  );
};
