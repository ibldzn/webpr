import type {
  LeadType,
  NewsArticle,
  Office,
  Page,
  Product,
  ProductSummary,
} from "@bank-dptaspen/shared";

import { ArticleCard, OfficeCard, ProductCard } from "./Cards";
import { HeroBanner } from "./HeroBanner";
import { LeadForm } from "./LeadForm";
import { ProductCalculator } from "./ProductCalculator";
import { RichText } from "./RichText";
import { WBSForm } from "./WBSForm";

export const HomeSections = ({
  homepage,
}: {
  homepage: {
    hero: NonNullable<import("@bank-dptaspen/shared").HomePage["hero"]>;
    quickLinks: import("@bank-dptaspen/shared").LinkItem[];
    featuredCategories: ProductSummary[];
    featuredNews: NewsArticle[];
    trustStatement: {
      title: string;
      description: string;
      image?: import("@bank-dptaspen/shared").MediaAsset | null;
    };
    serviceBanner?: {
      title: string;
      image?: import("@bank-dptaspen/shared").MediaAsset | null;
    };
  };
}) => {
  return (
    <div className="space-y-14">
      <HeroBanner hero={homepage.hero} />

      <section className="grid gap-4 md:grid-cols-3">
        {homepage.quickLinks.map((link) => (
          <a key={`${link.label}-${link.href}`} className="panel p-6 text-sm font-semibold text-brand-navy" href={link.href}>
            {link.label}
          </a>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">Produk dan Layanan</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand-navy">Struktur layanan publik perusahaan</h2>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {homepage.featuredCategories.map((item) => (
            <ProductCard key={item.fullPath} product={item} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">Pelayanan</p>
          <h2 className="mt-3 text-3xl font-semibold text-brand-navy">{homepage.trustStatement.title}</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-brand-ink/75">{homepage.trustStatement.description}</p>
        </div>
        <div className="panel bg-brand-navy p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Tagline Layanan</p>
          <h2 className="mt-3 text-3xl font-semibold">{homepage.serviceBanner?.title ?? "#Mudah dan Nyaman"}</h2>
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">Berita</p>
          <h2 className="mt-3 text-3xl font-semibold text-brand-navy">Seputar berita dan informasi</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {homepage.featuredNews.map((article) => (
            <ArticleCard key={article.fullPath} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
};

export const PageTemplate = ({
  page,
  offices,
  executives,
}: {
  page: Page;
  offices?: Office[];
  executives?: import("@bank-dptaspen/shared").ExecutiveProfile[];
}) => {
  return (
    <div className="space-y-10">
      {page.hero ? <HeroBanner hero={page.hero} /> : null}

      {page.excerpt ? (
        <section className="panel p-8">
          <p className="text-base leading-8 text-brand-ink/75">{page.excerpt}</p>
        </section>
      ) : null}

      {"body" in page && page.body ? (
        <section className="panel p-8">
          <RichText value={page.body} />
        </section>
      ) : null}

      {page.blocks.map((block, index) => {
        if (block.type === "rich-text") {
          return (
            <section className="panel p-8" key={`${block.type}-${index}`}>
              {block.title ? <h2 className="mb-5 text-2xl font-semibold text-brand-navy">{block.title}</h2> : null}
              <RichText value={block.content} />
            </section>
          );
        }

        if (block.type === "card-grid") {
          return (
            <section className="space-y-6" key={`${block.type}-${index}`}>
              <div>
                <h2 className="text-2xl font-semibold text-brand-navy">{block.title}</h2>
                {block.description ? <p className="mt-2 text-base leading-8 text-brand-ink/70">{block.description}</p> : null}
              </div>
              <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
                {block.items.map((item) => (
                  <article key={item.title} className="panel p-6">
                    <h3 className="text-xl font-semibold text-brand-navy">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-brand-ink/75">{item.description}</p>
                    {item.href ? (
                      <a className="mt-4 inline-flex text-sm font-semibold text-brand-royal hover:text-brand-gold" href={item.href}>
                        Lihat detail
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === "download-list" && block.items?.length) {
          return (
            <section className="panel p-8" key={`${block.type}-${index}`}>
              <h2 className="text-2xl font-semibold text-brand-navy">{block.title}</h2>
              {block.description ? <p className="mt-2 text-base leading-8 text-brand-ink/70">{block.description}</p> : null}
              <ul className="mt-6 space-y-4">
                {block.items.map((item) => (
                  <li key={item.slug} className="rounded-2xl border border-brand-mist px-4 py-4">
                    <a className="font-semibold text-brand-royal hover:text-brand-gold" href={item.file.url}>
                      {item.title}
                    </a>
                    {item.description ? <p className="mt-2 text-sm text-brand-ink/70">{item.description}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          );
        }

        if (block.type === "office-list" && (block.items?.length || offices?.length)) {
          const officeItems = block.items?.length ? block.items : offices;
          return (
            <section className="space-y-6" key={`${block.type}-${index}`}>
              <div>
                <h2 className="text-2xl font-semibold text-brand-navy">{block.title}</h2>
                {block.description ? <p className="mt-2 text-base leading-8 text-brand-ink/70">{block.description}</p> : null}
              </div>
              <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
                {officeItems?.map((office) => (
                  <OfficeCard key={office.slug} office={office} />
                ))}
              </div>
            </section>
          );
        }

        if (block.type === "leadership" && (block.items?.length || executives?.length)) {
          const executiveItems = block.items?.length ? block.items : executives;
          return (
            <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3" key={`${block.type}-${index}`}>
              {executiveItems?.map((executive) => (
                <article key={executive.slug} className="panel p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">{executive.role}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-brand-navy">{executive.name}</h3>
                  <div className="mt-4 text-sm leading-7 text-brand-ink/75">
                    <RichText value={executive.biography} />
                  </div>
                </article>
              ))}
            </section>
          );
        }

        return null;
      })}

      {page.pageType === "lead-form" && "leadFormType" in page && page.leadFormType ? (
        <LeadForm path={page.fullPath} type={page.leadFormType as LeadType} />
      ) : null}

      {page.pageType === "wbs" ? <WBSForm path={page.fullPath} /> : null}

      {page.pageType === "career" && "externalEmbedUrl" in page && page.externalEmbedUrl ? (
        <section className="panel overflow-hidden">
          <iframe className="min-h-[720px] w-full" src={page.externalEmbedUrl} title={page.title} />
        </section>
      ) : null}

      {page.pageType === "contact" && offices?.length ? (
        <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {offices.map((office) => (
            <OfficeCard key={office.slug} office={office} />
          ))}
        </section>
      ) : null}

      {page.pageType === "company" && executives?.length ? (
        <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {executives.map((executive) => (
            <article key={executive.slug} className="panel p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">{executive.role}</p>
              <h3 className="mt-3 text-2xl font-semibold text-brand-navy">{executive.name}</h3>
              <div className="mt-4 text-sm leading-7 text-brand-ink/75">
                <RichText value={executive.biography} />
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {page.attachments?.length ? (
        <section className="panel p-8">
          <h2 className="text-2xl font-semibold text-brand-navy">Dokumen terkait</h2>
          <ul className="mt-6 space-y-4">
            {page.attachments.map((item) => (
              <li key={item.slug} className="rounded-2xl border border-brand-mist px-4 py-4">
                <a className="font-semibold text-brand-royal hover:text-brand-gold" href={item.file.url}>
                  {item.title}
                </a>
                {item.description ? <p className="mt-2 text-sm text-brand-ink/70">{item.description}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
};

export const CategoryTemplate = ({
  category,
  products,
}: {
  category: ProductSummary;
  products: Product[];
}) => {
  return (
    <div className="space-y-8">
      {category.hero ? <HeroBanner hero={category.hero} /> : null}
      {category.excerpt ? (
        <section className="panel p-8">
          <p className="text-base leading-8 text-brand-ink/75">{category.excerpt}</p>
        </section>
      ) : null}
      <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.fullPath} product={product} />
        ))}
      </section>
    </div>
  );
};

export const ProductTemplate = ({ product }: { product: Product }) => {
  return (
    <div className="space-y-10">
      <section className="panel p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">{product.category}</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-brand-navy">{product.title}</h1>
        <p className="mt-4 text-base leading-8 text-brand-ink/75">{product.summary}</p>
      </section>

      {product.body ? (
        <section className="panel p-8">
          <RichText value={product.body} />
        </section>
      ) : null}

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-8">
          <h2 className="text-2xl font-semibold text-brand-navy">Keunggulan</h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-brand-ink/75">
            {product.benefits.map((benefit) => (
              <li key={benefit}>• {benefit}</li>
            ))}
          </ul>
        </div>
        <div className="panel p-8">
          <h2 className="text-2xl font-semibold text-brand-navy">Persyaratan</h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-brand-ink/75">
            {product.requirements.map((requirement) => (
              <li key={requirement}>• {requirement}</li>
            ))}
          </ul>
        </div>
      </section>

      {product.procedures?.length ? (
        <section className="panel p-8">
          <h2 className="text-2xl font-semibold text-brand-navy">Prosedur</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-7 text-brand-ink/75">
            {product.procedures.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      ) : null}

      {product.calculator?.enabled ? <ProductCalculator category={product.category} config={product.calculator} /> : null}

      {product.downloads?.length ? (
        <section className="panel p-8">
          <h2 className="text-2xl font-semibold text-brand-navy">Dokumen unduhan</h2>
          <ul className="mt-6 space-y-4">
            {product.downloads.map((item) => (
              <li key={item.slug} className="rounded-2xl border border-brand-mist px-4 py-4">
                <a className="font-semibold text-brand-royal hover:text-brand-gold" href={item.file.url}>
                  {item.title}
                </a>
                {item.description ? <p className="mt-2 text-sm text-brand-ink/70">{item.description}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {product.brochures?.length ? (
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-brand-navy">Brosur terkait</h2>
            <p className="mt-2 text-base leading-8 text-brand-ink/70">Materi publikasi produk yang tersedia untuk kebutuhan informasi publik.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {product.brochures.map((brochure) => (
              <article key={brochure.slug} className="panel p-6">
                <h3 className="text-xl font-semibold text-brand-navy">{brochure.title}</h3>
                {brochure.summary ? <p className="mt-3 text-sm leading-7 text-brand-ink/75">{brochure.summary}</p> : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {product.cta ? (
        <section className="panel bg-brand-navy p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Tindak Lanjut</p>
          <h2 className="mt-3 text-2xl font-semibold">{product.cta.label}</h2>
          {product.cta.description ? <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">{product.cta.description}</p> : null}
          <a className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-navy" href={product.cta.href}>
            Lanjutkan
          </a>
        </section>
      ) : null}
    </div>
  );
};
