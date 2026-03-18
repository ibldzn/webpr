export const SITE_SLUG = "bank-dp-taspen";

export const PRODUCT_CATEGORY_SLUGS = [
  "kredit",
  "tabungan",
  "deposito",
  "layanan",
] as const;

export const REPORT_TYPES = [
  "laporan-keuangan",
  "laporan-gcg",
  "laporan-annual-report",
  "laporan-tahunan",
  "laporan-publikasi",
  "piagam-audit",
  "legalitas",
] as const;

export const USER_ROLES = [
  "super-admin",
  "content-admin",
  "editor",
  "viewer",
] as const;

export const LEAD_TYPES = [
  "credit",
  "deposit",
  "savings",
] as const;

export const REDIRECT_RULES = [
  {
    from: "/index/",
    to: "/",
    permanent: true,
  },
  {
    from: "/test-form/",
    to: "/404",
    permanent: false,
  },
] as const;
