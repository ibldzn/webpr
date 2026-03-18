import type { Metadata } from "next";

import type { SEOFields, SiteSettings } from "@bank-dptaspen/shared";

import { absoluteUrl } from "../utils/format";

type BuildMetadataInput = {
  title: string;
  seo?: SEOFields;
  pathname: string;
  settings?: SiteSettings | null;
  descriptionFallback?: string;
};

export const buildMetadata = ({
  title,
  seo,
  pathname,
  settings,
  descriptionFallback,
}: BuildMetadataInput): Metadata => {
  const siteName = settings?.siteName ?? "Bank DP Taspen";
  const fullTitle = seo?.title ?? `${title} | ${siteName}`;
  const description =
    seo?.description ??
    descriptionFallback ??
    settings?.defaultSeo?.description ??
    "Website resmi Bank DP Taspen untuk profil perusahaan, produk, layanan, berita, dan informasi korporasi.";
  const canonical = seo?.canonicalUrl ?? absoluteUrl(pathname);

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical,
    },
    robots: seo?.noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      url: canonical,
      siteName,
      images: seo?.ogImage?.url
        ? [
            {
              url: seo.ogImage.url,
              alt: seo.ogImage.alt ?? fullTitle,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: seo?.ogImage?.url ? [seo.ogImage.url] : undefined,
    },
  };
};
