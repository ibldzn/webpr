import { REDIRECT_RULES } from "./constants";
import type { LeadType, ProductCategorySlug, ReportType } from "./types";

type SeedTextNode = {
  type: string;
  children?: SeedTextNode[];
  text?: string;
  tag?: string | number;
  direction?: "ltr" | "rtl" | null;
  format?: number | string;
  indent?: number;
  detail?: number;
  mode?: "normal" | "segmented" | "token";
  style?: string;
  textFormat?: number;
  textStyle?: string;
  version?: number;
};

type SeedRichText = {
  root: {
    type: "root";
    children: SeedTextNode[];
    direction: "ltr";
    format: "";
    indent: 0;
    version: 1;
  };
};

type SeedMediaAsset = {
  key: string;
  fileName: string;
  alt: string;
  caption?: string;
};

type SeedDownloadFile = {
  key: string;
  fileName: string;
  title: string;
  slug: string;
  description?: string;
  category?: string;
  publishedAt?: string;
  externalSourceUrl?: string;
};

type SeedBrochure = {
  title: string;
  slug: string;
  summary?: string;
  imageKey: string;
  relatedCategory?: ProductCategorySlug;
  sortOrder?: number;
};

type SeedCategory = {
  title: string;
  slug: ProductCategorySlug;
  fullPath: string;
  summary: string;
  body?: SeedRichText;
  hero?: {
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
  };
  showOnHomepage?: boolean;
  sortOrder?: number;
};

type SeedProduct = {
  title: string;
  slug: string;
  fullPath: string;
  category: ProductCategorySlug;
  summary: string;
  body?: SeedRichText;
  benefits: string[];
  requirements: string[];
  procedures?: string[];
  featuredImageKey?: string;
  brochures?: string[];
  downloads?: string[];
  sortOrder?: number;
  callToAction?: {
    label: string;
    href: string;
    description?: string;
  };
  calculator?: {
    enabled: boolean;
    title?: string;
    description?: string;
    amountLabel?: string;
    amountPlaceholder?: string;
    termLabel?: string;
    options?: Array<{
      label: string;
      value: string;
      interestRate?: number;
    }>;
  };
};

type SeedNews = {
  title: string;
  slug: string;
  fullPath: string;
  excerpt?: string;
  publishedAt: string;
  coverImageKey?: string;
  body: SeedRichText;
  categories?: string[];
  tags?: string[];
  legacySourceUrl?: string;
};

type SeedExecutive = {
  name: string;
  slug: string;
  role: string;
  tenure?: string;
  photoKey?: string;
  biography: SeedRichText;
  sortOrder?: number;
};

type SeedOffice = {
  name: string;
  slug: string;
  officeType: "pusat" | "cabang" | "kas" | "service-point";
  isHeadOffice?: boolean;
  address: string;
  city: string;
  province: string;
  postalCode?: string;
  email?: string;
  phone?: string;
  mapUrl?: string;
  latitude?: number;
  longitude?: number;
  sortOrder?: number;
};

type SeedCareerPosting = {
  title: string;
  slug: string;
  location: string;
  department?: string;
  employmentType?: string;
  summary?: string;
  body: SeedRichText;
  publishedAt: string;
  closeAt?: string;
  externalApplyUrl?: string;
  isActive?: boolean;
};

type SeedReport = {
  title: string;
  slug: string;
  type: ReportType;
  summary?: string;
  publishedAt: string;
  periodLabel?: string;
  fileKey: string;
  thumbnailKey?: string;
  relatedPageSlug?: string;
};

type SeedPageBlock =
  | {
      blockType: "rich-text";
      title?: string;
      content: SeedRichText;
    }
  | {
      blockType: "card-grid";
      title: string;
      description?: string;
      items: Array<{
        title: string;
        description: string;
        href?: string;
      }>;
    }
  | {
      blockType: "download-list";
      title: string;
      description?: string;
      items: string[];
    }
  | {
      blockType: "office-list";
      title: string;
      description?: string;
      items: string[];
    }
  | {
      blockType: "leadership";
      title: string;
      description?: string;
      items: string[];
    };

type SeedPage = {
  title: string;
  slug: string;
  fullPath: string;
  pageType: "generic" | "company" | "governance" | "report" | "contact" | "career" | "lead-form" | "wbs";
  excerpt?: string;
  hero?: {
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
  };
  body?: SeedRichText;
  layout?: SeedPageBlock[];
  attachments?: string[];
  reportType?: ReportType;
  leadFormType?: LeadType;
  externalEmbedUrl?: string;
  relatedOffices?: string[];
  relatedExecutives?: string[];
  sortOrder?: number;
  legacySourceUrl?: string;
};

const textNode = (text: string): SeedTextNode => ({
  type: "text",
  text,
  detail: 0,
  format: 0,
  mode: "normal",
  style: "",
  version: 1,
});

const paragraph = (text: string): SeedTextNode => ({
  type: "paragraph",
  children: [textNode(text)],
  direction: "ltr",
  format: "",
  indent: 0,
  textFormat: 0,
  textStyle: "",
  version: 1,
});

const heading = (text: string, level = 2): SeedTextNode => ({
  type: "heading",
  tag: `h${level}`,
  children: [textNode(text)],
  direction: "ltr",
  format: "",
  indent: 0,
  version: 1,
});

const bulletParagraphs = (items: string[]) => items.map((item) => paragraph(`• ${item}`));

const richText = (...children: SeedTextNode[]): SeedRichText => ({
  root: {
    type: "root",
    children,
    direction: "ltr",
    format: "",
    indent: 0,
    version: 1,
  },
});

export const sampleSeedData = {
  mediaAssets: [
    {
      key: "logo",
      fileName: "logo-bankdptaspen.svg",
      alt: "Logo Bank DP Taspen",
      caption: "Identitas visual utama Bank DP Taspen",
    },
    {
      key: "logo-mark",
      fileName: "logo-mark-bankdptaspen.svg",
      alt: "Logo mark Bank DP Taspen",
    },
    {
      key: "hero",
      fileName: "hero-bank.svg",
      alt: "Ilustrasi layanan perbankan Bank DP Taspen",
      caption: "Hero corporate profile Bank DP Taspen",
    },
    {
      key: "governance",
      fileName: "governance-bank.svg",
      alt: "Ilustrasi tata kelola perusahaan",
    },
    {
      key: "network",
      fileName: "network-bank.svg",
      alt: "Ilustrasi jaringan layanan dan kantor",
    },
    {
      key: "product-kredit",
      fileName: "product-kredit.svg",
      alt: "Ilustrasi produk kredit",
    },
    {
      key: "product-tabungan",
      fileName: "product-tabungan.svg",
      alt: "Ilustrasi produk tabungan",
    },
    {
      key: "product-deposito",
      fileName: "product-deposito.svg",
      alt: "Ilustrasi produk deposito",
    },
    {
      key: "product-layanan",
      fileName: "product-layanan.svg",
      alt: "Ilustrasi layanan perbankan",
    },
  ] satisfies SeedMediaAsset[],
  downloadFiles: [
    {
      key: "laporan-keuangan-2024",
      fileName: "laporan-keuangan-2024.txt",
      title: "Laporan Keuangan 2024",
      slug: "laporan-keuangan-2024",
      description: "Dokumen contoh laporan keuangan tahunan yang akan digantikan hasil migrasi resmi.",
      category: "Laporan Keuangan",
      publishedAt: "2025-01-31T00:00:00.000Z",
      externalSourceUrl: "https://bankdptaspen.co.id/laporan-keuangan/",
    },
    {
      key: "laporan-gcg-2024",
      fileName: "laporan-gcg-2024.txt",
      title: "Laporan GCG 2024",
      slug: "laporan-gcg-2024",
      description: "Dokumen contoh laporan tata kelola perusahaan.",
      category: "Laporan GCG",
      publishedAt: "2025-01-31T00:00:00.000Z",
      externalSourceUrl: "https://bankdptaspen.co.id/laporan-gcg/",
    },
    {
      key: "piagam-audit",
      fileName: "piagam-audit.txt",
      title: "Piagam Audit Internal",
      slug: "piagam-audit-internal",
      description: "Naskah acuan audit internal untuk kebutuhan bootstrap CMS.",
      category: "Governance",
      publishedAt: "2025-01-15T00:00:00.000Z",
      externalSourceUrl: "https://bankdptaspen.co.id/piagam-audit/",
    },
    {
      key: "brosur-kredit",
      fileName: "brosur-kredit.txt",
      title: "Brosur Kredit Prapensiun",
      slug: "brosur-kredit-prapensiun",
      description: "Brosur contoh produk kredit prapensiun.",
      category: "Brosur",
    },
  ] satisfies SeedDownloadFile[],
  siteSettings: {
    siteName: "Bank DP Taspen",
    siteTagline: "Corporate Profile & Public Information Portal",
    legalName: "PT Bank Perekonomian Rakyat Dana Pensiun Taspen",
    corporateAddress: "Jl. Raya Pd. Gede No. 9, Jatirahayu, Pondok Melati, Kota Bekasi 17414",
    corporateEmail: "info@bankdptaspen.co.id",
    corporatePhone: "(021) 8467 944",
    callCenter: "1500 198",
    whatsappNumber: "6282123496718",
    socialLinks: [
      {
        label: "Instagram",
        href: "https://bankdptaspen.co.id/",
      },
      {
        label: "LinkedIn",
        href: "https://bankdptaspen.co.id/",
      },
    ],
    defaultSeo: {
      title: "Bank DP Taspen | Corporate Profile",
      description:
        "Website resmi Bank DP Taspen untuk profil perusahaan, informasi korporasi, produk, layanan, berita, dan pengumuman.",
      keywords: ["bank dp taspen", "bpr", "corporate profile", "produk", "berita"],
    },
  },
  seoDefaults: {
    titleSuffix: " | Bank DP Taspen",
    defaultDescription:
      "Portal resmi Bank DP Taspen untuk informasi perusahaan, produk, layanan, publikasi, dan berita.",
    organizationName: "Bank DP Taspen",
    legalName: "PT Bank Perekonomian Rakyat Dana Pensiun Taspen",
    organizationType: "FinancialService",
  },
  announcementBar: {
    enabled: true,
    text: "Seluruh materi konten pada lingkungan baru ini dikelola internal Bank DP Taspen.",
    tone: "info",
    href: "/kontak/",
  },
  contactSettings: {
    headOfficeLabel: "Kantor Pusat",
    headOfficeAddress: "Jl. Raya Pd. Gede No. 9, Jatirahayu, Pondok Melati, Kota Bekasi 17414",
    corporateEmail: "info@bankdptaspen.co.id",
    corporatePhone: "(021) 8467 944",
    callCenter: "1500 198",
    whatsappNumber: "6282123496718",
    mapEmbedUrl: "https://www.google.com/maps?q=Bank%20DP%20Taspen",
    serviceHours: "Senin - Jumat, 08.00 - 15.00 WIB",
  },
  navigation: {
    primary: [
      {
        label: "Beranda",
        href: "/",
      },
      {
        label: "Tentang Kami",
        children: [
          { label: "Sekilas Tentang", href: "/sekilas-tentang/" },
          { label: "Legalitas Perusahaan", href: "/legalitas-perusahaan/" },
          { label: "Struktur Organisasi", href: "/struktur-organisasi/" },
          { label: "Pengurus", href: "/pengurus/" },
          { label: "Visi & Misi", href: "/visi-misi/" },
          { label: "Penghargaan", href: "/penghargaan/" },
          { label: "Piagam Audit", href: "/piagam-audit/" },
        ],
      },
      {
        label: "Produk",
        children: [
          { label: "Kredit", href: "/kredit/" },
          { label: "Tabungan", href: "/tabungan/" },
          { label: "Deposito", href: "/deposito/" },
          { label: "Layanan", href: "/layanan/" },
        ],
      },
      {
        label: "Berita",
        href: "/berita",
      },
      {
        label: "Brosur",
        href: "/brosur/",
      },
      {
        label: "Kontak",
        href: "/kontak/",
      },
      {
        label: "Karir",
        href: "/karir/",
      },
    ],
    utility: [
      {
        label: "Whistle Blowing System",
        href: "/whistle-blowing-system/",
      },
      {
        label: "Formulir Kredit",
        href: "/formulir-kredit/",
      },
    ],
  },
  footer: {
    aboutText:
      "Bank DP Taspen merupakan lembaga jasa keuangan yang berfokus pada layanan korporasi, publikasi perusahaan, dan produk perbankan dengan tata kelola yang terukur.",
    columns: [
      {
        title: "Profil",
        links: [
          { label: "Sekilas Tentang", href: "/sekilas-tentang/" },
          { label: "Visi & Misi", href: "/visi-misi/" },
          { label: "Pengurus", href: "/pengurus/" },
        ],
      },
      {
        title: "Produk",
        links: [
          { label: "Kredit", href: "/kredit/" },
          { label: "Tabungan", href: "/tabungan/" },
          { label: "Deposito", href: "/deposito/" },
        ],
      },
      {
        title: "Publikasi",
        links: [
          { label: "Berita", href: "/berita" },
          { label: "Brosur", href: "/brosur/" },
          { label: "Piagam Audit", href: "/piagam-audit/" },
        ],
      },
    ],
    badges: [
      {
        label: "Audit Trail",
        description: "Seluruh perubahan konten tercatat untuk kebutuhan tata kelola.",
      },
      {
        label: "CMS Internal",
        description: "Pengelolaan konten dilakukan langsung oleh tim internal.",
      },
    ],
    legalText:
      "Informasi pada situs ini dikelola oleh Bank DP Taspen sebagai kanal resmi perusahaan. Konten dokumen dan publikasi harus direviu sebelum dipublikasikan.",
  },
  categories: [
    {
      title: "Kredit",
      slug: "kredit",
      fullPath: "/kredit/",
      summary: "Informasi produk kredit untuk kebutuhan pembiayaan pensiunan dan pegawai.",
      body: richText(
        paragraph("Kelompok produk kredit disusun untuk menampilkan manfaat, persyaratan, alur pengajuan, dan dokumen pendukung secara konsisten."),
      ),
      hero: {
        eyebrow: "Produk",
        title: "Produk Kredit",
        description: "Informasi terstruktur mengenai penyaluran kredit dan formulir minat produk.",
        backgroundImageKey: "product-kredit",
        primaryAction: {
          label: "Ajukan Minat",
          href: "/formulir-kredit/",
        },
      },
      sortOrder: 1,
    },
    {
      title: "Tabungan",
      slug: "tabungan",
      fullPath: "/tabungan/",
      summary: "Informasi produk tabungan untuk kebutuhan transaksi dan penyimpanan dana.",
      hero: {
        eyebrow: "Produk",
        title: "Produk Tabungan",
        description: "Daftar produk tabungan dengan penjelasan manfaat, persyaratan, dan dokumen pendukung.",
        backgroundImageKey: "product-tabungan",
      },
      sortOrder: 2,
    },
    {
      title: "Deposito",
      slug: "deposito",
      fullPath: "/deposito/",
      summary: "Informasi deposito berjangka dengan struktur tenor dan suku bunga indikatif.",
      hero: {
        eyebrow: "Produk",
        title: "Produk Deposito",
        description: "Rincian produk deposito yang dapat dikelola dan dipublikasikan langsung oleh tim internal.",
        backgroundImageKey: "product-deposito",
      },
      sortOrder: 3,
    },
    {
      title: "Layanan",
      slug: "layanan",
      fullPath: "/layanan/",
      summary: "Informasi layanan transaksi, kanal pembayaran, dan layanan operasional perusahaan.",
      hero: {
        eyebrow: "Layanan",
        title: "Layanan Perbankan",
        description: "Publikasi kanal layanan dan dukungan operasional yang tersedia untuk nasabah.",
        backgroundImageKey: "product-layanan",
      },
      sortOrder: 4,
    },
  ] satisfies SeedCategory[],
  brochures: [
    {
      title: "Brosur Kredit Prapensiun",
      slug: "brosur-kredit-prapensiun",
      summary: "Materi pemasaran resmi untuk produk kredit prapensiun.",
      imageKey: "product-kredit",
      relatedCategory: "kredit",
      sortOrder: 1,
    },
    {
      title: "Brosur Tabungan Prima",
      slug: "brosur-tabungan-prima",
      summary: "Materi komunikasi resmi produk tabungan prima.",
      imageKey: "product-tabungan",
      relatedCategory: "tabungan",
      sortOrder: 2,
    },
    {
      title: "Brosur Deposito Berjangka",
      slug: "brosur-deposito-berjangka",
      summary: "Materi komunikasi resmi produk deposito berjangka.",
      imageKey: "product-deposito",
      relatedCategory: "deposito",
      sortOrder: 3,
    },
  ] satisfies SeedBrochure[],
  products: [
    {
      title: "Kredit Prapensiun",
      slug: "kredit-prapensiun",
      fullPath: "/kredit/kredit-prapensiun/",
      category: "kredit",
      summary: "Fasilitas pembiayaan untuk calon pensiunan dengan proses administrasi yang terdokumentasi.",
      body: richText(
        paragraph("Halaman produk disusun dengan struktur yang mudah dipelihara: ringkasan, manfaat, persyaratan, prosedur, dokumen unduhan, dan CTA."),
        paragraph("Nilai simulasi pada implementasi awal bersifat indikatif dan perlu diselaraskan dengan formula resmi saat QA bisnis."),
      ),
      benefits: [
        "Skema publikasi manfaat produk yang mudah diperbarui melalui CMS.",
        "Konten persyaratan dan prosedur dapat diperbarui tanpa perubahan kode.",
        "Mendukung tautan formulir minat produk dan dokumen pendukung.",
      ],
      requirements: [
        "Identitas diri yang masih berlaku.",
        "Dokumen pendukung penghasilan atau manfaat pensiun.",
        "Dokumen tambahan sesuai kebutuhan analisa kredit.",
      ],
      procedures: [
        "Nasabah mengisi formulir minat atau berkonsultasi dengan kantor terdekat.",
        "Tim operasional melakukan verifikasi awal dokumen.",
        "Status pengajuan ditindaklanjuti melalui proses internal perusahaan.",
      ],
      featuredImageKey: "product-kredit",
      brochures: ["brosur-kredit-prapensiun"],
      downloads: ["brosur-kredit"],
      sortOrder: 1,
      callToAction: {
        label: "Isi Formulir Kredit",
        href: "/formulir-kredit/",
      },
      calculator: {
        enabled: true,
        title: "Simulasi Indikatif Kredit",
        description: "Simulasi awal untuk kebutuhan estimasi internal-facing replacement. Formula resmi disesuaikan pada tahap QA bisnis.",
        amountLabel: "Plafon Pembiayaan",
        amountPlaceholder: "Contoh: 50000000",
        termLabel: "Tenor",
        options: [
          { label: "12 Bulan", value: "12", interestRate: 10 },
          { label: "24 Bulan", value: "24", interestRate: 10.5 },
          { label: "36 Bulan", value: "36", interestRate: 11 },
        ],
      },
    },
    {
      title: "Tabungan Prima",
      slug: "tabungan-prima",
      fullPath: "/tabungan/tabungan-prima/",
      category: "tabungan",
      summary: "Produk tabungan untuk mendukung transaksi harian dan kebutuhan penyimpanan dana.",
      body: richText(
        paragraph("Informasi produk tabungan ditampilkan dengan struktur formal yang konsisten dan dapat dikelola penuh dari CMS."),
      ),
      benefits: [
        "Informasi fitur produk terpusat.",
        "Brosur dan dokumen unduhan dapat dipasang per produk.",
        "Mudah dipublikasikan ulang saat ada perubahan kebijakan atau biaya.",
      ],
      requirements: ["Identitas diri", "Setoran awal sesuai ketentuan", "Form pembukaan rekening"],
      procedures: [
        "Nasabah menyiapkan dokumen identitas.",
        "Petugas melakukan verifikasi dan pembukaan rekening.",
      ],
      featuredImageKey: "product-tabungan",
      brochures: ["brosur-tabungan-prima"],
      sortOrder: 2,
      callToAction: {
        label: "Isi Formulir Tabungan",
        href: "/formulir-tabungan/",
      },
    },
    {
      title: "Deposito Berjangka",
      slug: "deposito-berjangka",
      fullPath: "/deposito/deposito-berjangka/",
      category: "deposito",
      summary: "Produk simpanan berjangka dengan tenor yang dapat dipilih sesuai profil kebutuhan.",
      body: richText(
        paragraph("Produk deposito disajikan dengan konfigurasi tenor dari CMS agar tim internal dapat memperbarui nilai indikatif secara terkontrol."),
      ),
      benefits: [
        "Pilihan tenor dapat diatur dari CMS.",
        "Informasi indikasi imbal hasil ditampilkan secara konsisten.",
        "Dapat ditautkan dengan formulir minat deposito.",
      ],
      requirements: ["Identitas diri", "Dana penempatan", "Form penempatan deposito"],
      procedures: [
        "Nasabah memilih tenor yang tersedia.",
        "Tim internal memproses penempatan berdasarkan ketentuan yang berlaku.",
      ],
      featuredImageKey: "product-deposito",
      brochures: ["brosur-deposito-berjangka"],
      sortOrder: 3,
      callToAction: {
        label: "Isi Formulir Deposito",
        href: "/formulir-deposito/",
      },
      calculator: {
        enabled: true,
        title: "Simulasi Indikatif Deposito",
        description: "Estimasi indikatif nilai akhir berdasarkan suku bunga tahunan sederhana.",
        amountLabel: "Nominal Penempatan",
        amountPlaceholder: "Contoh: 100000000",
        termLabel: "Tenor",
        options: [
          { label: "1 Bulan", value: "1", interestRate: 4.25 },
          { label: "3 Bulan", value: "3", interestRate: 4.5 },
          { label: "6 Bulan", value: "6", interestRate: 4.75 },
        ],
      },
    },
    {
      title: "Layanan Transfer dan Pembayaran",
      slug: "layanan-transfer-dan-pembayaran",
      fullPath: "/layanan/layanan-transfer-dan-pembayaran/",
      category: "layanan",
      summary: "Publikasi layanan transaksi yang tersedia untuk nasabah dan mitra perusahaan.",
      body: richText(
        paragraph("Kategori layanan digunakan untuk mengelola informasi non-produk seperti kanal transaksi, pembayaran, dan layanan pendukung."),
      ),
      benefits: [
        "Informasi layanan dapat diperbarui tanpa deploy ulang.",
        "Mendukung keterhubungan ke kantor cabang dan informasi kontak.",
      ],
      requirements: ["Mengikuti ketentuan internal perusahaan", "Dokumen pendukung bila diperlukan"],
      procedures: ["Nasabah menghubungi kantor terdekat untuk verifikasi layanan tersedia."],
      featuredImageKey: "product-layanan",
      sortOrder: 4,
    },
  ] satisfies SeedProduct[],
  news: [
    {
      title: "Peningkatan Kanal Informasi Publik Bank DP Taspen",
      slug: "peningkatan-kanal-informasi-publik",
      fullPath: "/berita/peningkatan-kanal-informasi-publik/",
      excerpt: "Peluncuran platform in-house untuk pengelolaan profil perusahaan, berita, dan publikasi resmi.",
      publishedAt: "2025-02-03T00:00:00.000Z",
      coverImageKey: "hero",
      body: richText(
        heading("Platform baru untuk pengelolaan konten", 2),
        paragraph("Implementasi ini memisahkan lapisan presentasi publik dari pengelolaan konten, sehingga tim internal dapat menerbitkan perubahan dengan alur persetujuan yang lebih tertib."),
        paragraph("Berita, halaman profil, dokumen unduhan, dan informasi kantor kini dimodelkan sebagai entitas CMS yang konsisten."),
      ),
      categories: ["Perusahaan"],
      tags: ["cms", "website", "publikasi"],
      legacySourceUrl: "https://bankdptaspen.co.id/",
    },
    {
      title: "Pembaruan Struktur Publikasi Produk dan Layanan",
      slug: "pembaruan-struktur-publikasi-produk",
      fullPath: "/berita/pembaruan-struktur-publikasi-produk/",
      excerpt: "Produk kredit, tabungan, deposito, dan layanan kini dikelola melalui skema konten terstruktur.",
      publishedAt: "2025-01-24T00:00:00.000Z",
      coverImageKey: "product-layanan",
      body: richText(
        paragraph("Setiap halaman produk kini memiliki bidang manfaat, persyaratan, prosedur, dokumen unduhan, dan SEO metadata yang dapat dikelola langsung melalui admin."),
      ),
      categories: ["Produk"],
      tags: ["produk", "layanan"],
    },
    {
      title: "Penguatan Tata Kelola Publikasi Korporasi",
      slug: "penguatan-tata-kelola-publikasi-korporasi",
      fullPath: "/berita/penguatan-tata-kelola-publikasi-korporasi/",
      excerpt: "Platform mendukung audit trail perubahan konten untuk kebutuhan operasional dan tata kelola.",
      publishedAt: "2025-01-10T00:00:00.000Z",
      coverImageKey: "governance",
      body: richText(
        paragraph("Setiap perubahan pada konten publik akan membentuk catatan audit yang memuat pelaku, operasi, dan snapshot data sebelum dan sesudah perubahan."),
      ),
      categories: ["Governance"],
      tags: ["audit", "governance"],
    },
  ] satisfies SeedNews[],
  executives: [
    {
      name: "Direktur Utama",
      slug: "direktur-utama",
      role: "Direktur Utama",
      tenure: "2023 - sekarang",
      photoKey: "governance",
      biography: richText(
        paragraph("Profil ini merupakan placeholder terstruktur untuk hasil migrasi profil pengurus dari situs publik lama."),
      ),
      sortOrder: 1,
    },
    {
      name: "Direktur Kepatuhan",
      slug: "direktur-kepatuhan",
      role: "Direktur Kepatuhan",
      tenure: "2024 - sekarang",
      photoKey: "governance",
      biography: richText(
        paragraph("Konten biografi dikelola sebagai rich text agar dapat disunting tanpa perubahan kode."),
      ),
      sortOrder: 2,
    },
    {
      name: "Komisaris Utama",
      slug: "komisaris-utama",
      role: "Komisaris Utama",
      tenure: "2022 - sekarang",
      photoKey: "governance",
      biography: richText(
        paragraph("Biografi pengurus pada implementasi awal perlu diverifikasi ulang dengan data resmi perusahaan saat migrasi final."),
      ),
      sortOrder: 3,
    },
  ] satisfies SeedExecutive[],
  offices: [
    {
      name: "Kantor Pusat Bekasi",
      slug: "kantor-pusat-bekasi",
      officeType: "pusat",
      isHeadOffice: true,
      address: "Jl. Raya Pd. Gede No. 9, Jatirahayu, Pondok Melati",
      city: "Bekasi",
      province: "Jawa Barat",
      postalCode: "17414",
      email: "info@bankdptaspen.co.id",
      phone: "(021) 8467 944",
      mapUrl: "https://www.google.com/maps?q=Bank%20DP%20Taspen%20Bekasi",
      latitude: -6.292,
      longitude: 106.945,
      sortOrder: 1,
    },
    {
      name: "Kantor Cabang Jakarta",
      slug: "kantor-cabang-jakarta",
      officeType: "cabang",
      address: "Jl. Contoh Cabang No. 10, Jakarta Timur",
      city: "Jakarta Timur",
      province: "DKI Jakarta",
      phone: "(021) 8899 1100",
      mapUrl: "https://www.google.com/maps?q=Jakarta%20Timur",
      sortOrder: 2,
    },
    {
      name: "Kantor Cabang Bandung",
      slug: "kantor-cabang-bandung",
      officeType: "cabang",
      address: "Jl. Contoh Cabang No. 12, Bandung",
      city: "Bandung",
      province: "Jawa Barat",
      phone: "(022) 7200 110",
      mapUrl: "https://www.google.com/maps?q=Bandung",
      sortOrder: 3,
    },
  ] satisfies SeedOffice[],
  careerPostings: [
    {
      title: "Staf Operasional Cabang",
      slug: "staf-operasional-cabang",
      location: "Bekasi",
      department: "Operasional",
      employmentType: "Full Time",
      summary: "Contoh lowongan kerja internal untuk membuktikan struktur data CMS.",
      body: richText(
        paragraph("Posisi ini digunakan sebagai contoh data awal. Alur rekrutmen final tetap diarahkan ke portal eksternal yang telah digunakan perusahaan."),
        ...bulletParagraphs([
          "Pengalaman operasional perbankan menjadi nilai tambah",
          "Mampu bekerja secara teliti",
          "Penempatan Bekasi",
        ]),
      ),
      publishedAt: "2025-02-01T00:00:00.000Z",
      closeAt: "2025-03-01T00:00:00.000Z",
      externalApplyUrl: "https://bankdptaspen.co.id/karir/",
      isActive: true,
    },
  ] satisfies SeedCareerPosting[],
  reports: [
    {
      title: "Laporan Keuangan 2024",
      slug: "laporan-keuangan-2024",
      type: "laporan-keuangan",
      summary: "Contoh entri laporan keuangan yang terhubung ke dokumen unduhan dan halaman publik terkait.",
      publishedAt: "2025-01-31T00:00:00.000Z",
      periodLabel: "Tahun Buku 2024",
      fileKey: "laporan-keuangan-2024",
      thumbnailKey: "governance",
      relatedPageSlug: "legalitas-perusahaan",
    },
    {
      title: "Laporan GCG 2024",
      slug: "laporan-gcg-2024",
      type: "laporan-gcg",
      summary: "Contoh entri tata kelola perusahaan yang terhubung ke dokumen resmi.",
      publishedAt: "2025-01-31T00:00:00.000Z",
      periodLabel: "Tahun Buku 2024",
      fileKey: "laporan-gcg-2024",
      thumbnailKey: "governance",
      relatedPageSlug: "piagam-audit",
    },
  ] satisfies SeedReport[],
  pages: [
    {
      title: "Sekilas Tentang",
      slug: "sekilas-tentang",
      fullPath: "/sekilas-tentang/",
      pageType: "company",
      excerpt: "Ringkasan profil perusahaan yang menggantikan halaman vendor menjadi struktur konten internal.",
      hero: {
        eyebrow: "Tentang Kami",
        title: "Sekilas Tentang Bank DP Taspen",
        description: "Halaman profil perusahaan yang dikelola internal dengan struktur blok yang dapat dipelihara.",
        backgroundImageKey: "hero",
      },
      body: richText(
        paragraph("Halaman ini memuat narasi profil singkat perusahaan. Kontennya perlu disesuaikan kembali dengan naskah resmi dari website publik saat migrasi final."),
      ),
      layout: [
        {
          blockType: "card-grid",
          title: "Sorotan Perusahaan",
          description: "Komponen grid ini cocok untuk menampilkan pilar utama corporate profile.",
          items: [
            {
              title: "Tata Kelola",
              description: "Informasi governance, audit, dan publikasi laporan perusahaan.",
              href: "/piagam-audit/",
            },
            {
              title: "Produk",
              description: "Halaman produk dan layanan dengan struktur konten terukur.",
              href: "/kredit/",
            },
            {
              title: "Jaringan Kantor",
              description: "Daftar kantor dan informasi kontak yang dikelola dari CMS.",
              href: "/kontak/",
            },
          ],
        },
      ],
      legacySourceUrl: "https://bankdptaspen.co.id/sekilas-tentang/",
    },
    {
      title: "Legalitas Perusahaan",
      slug: "legalitas-perusahaan",
      fullPath: "/legalitas-perusahaan/",
      pageType: "governance",
      excerpt: "Dokumen legal dan perizinan perusahaan ditampilkan sebagai konten terstruktur dan lampiran dokumen.",
      hero: {
        eyebrow: "Governance",
        title: "Legalitas Perusahaan",
        description: "Ruang publikasi legalitas dan dokumen formal perusahaan.",
        backgroundImageKey: "governance",
      },
      body: richText(
        paragraph("Halaman ini menjadi pusat informasi legalitas perusahaan. Dokumen final hasil migrasi perlu direviu dan dilampirkan oleh tim internal."),
      ),
      attachments: ["laporan-keuangan-2024"],
      legacySourceUrl: "https://bankdptaspen.co.id/legalitas-perusahaan/",
    },
    {
      title: "Struktur Organisasi",
      slug: "struktur-organisasi",
      fullPath: "/struktur-organisasi/",
      pageType: "company",
      excerpt: "Visual struktur organisasi dan penanggung jawab dapat dikelola oleh tim internal.",
      hero: {
        eyebrow: "Tentang Kami",
        title: "Struktur Organisasi",
        description: "Halaman organisasi dengan dukungan rich text, kartu, dan lampiran.",
        backgroundImageKey: "network",
      },
      body: richText(paragraph("Diagram struktur organisasi final dan deskripsi unit kerja perlu dipastikan kembali pada tahap migrasi konten.")),
      legacySourceUrl: "https://bankdptaspen.co.id/struktur-organisasi/",
    },
    {
      title: "Pengurus",
      slug: "pengurus",
      fullPath: "/pengurus/",
      pageType: "company",
      excerpt: "Profil pengurus inti perusahaan.",
      hero: {
        eyebrow: "Tentang Kami",
        title: "Pengurus Bank DP Taspen",
        description: "Halaman pengurus dengan dukungan relasi profil dan rich text.",
        backgroundImageKey: "governance",
      },
      layout: [
        {
          blockType: "leadership",
          title: "Profil Pengurus",
          description: "Relasi pengurus dapat diatur langsung dari CMS.",
          items: ["direktur-utama", "direktur-kepatuhan", "komisaris-utama"],
        },
      ],
      relatedExecutives: ["direktur-utama", "direktur-kepatuhan", "komisaris-utama"],
      legacySourceUrl: "https://bankdptaspen.co.id/pengurus/",
    },
    {
      title: "Visi & Misi",
      slug: "visi-misi",
      fullPath: "/visi-misi/",
      pageType: "company",
      excerpt: "Ruang publikasi visi, misi, dan nilai perusahaan.",
      body: richText(
        heading("Visi", 2),
        paragraph("Menjadi lembaga jasa keuangan yang terpercaya dan dikelola secara sehat."),
        heading("Misi", 2),
        ...bulletParagraphs([
          "Memberikan layanan yang profesional dan bertanggung jawab.",
          "Menjaga tata kelola perusahaan yang baik.",
          "Mendukung kebutuhan informasi korporasi yang akurat dan mutakhir.",
        ]),
      ),
      legacySourceUrl: "https://bankdptaspen.co.id/visi-misi/",
    },
    {
      title: "Penghargaan",
      slug: "penghargaan",
      fullPath: "/penghargaan/",
      pageType: "company",
      excerpt: "Publikasi penghargaan dan pencapaian perusahaan.",
      body: richText(
        paragraph("Halaman penghargaan dapat menggunakan rich text atau card grid. Data final perlu diimpor dari situs vendor setelah diverifikasi."),
      ),
      legacySourceUrl: "https://bankdptaspen.co.id/penghargaan/",
    },
    {
      title: "Piagam Audit",
      slug: "piagam-audit",
      fullPath: "/piagam-audit/",
      pageType: "report",
      excerpt: "Publikasi piagam audit dan dokumen tata kelola terkait.",
      reportType: "piagam-audit",
      hero: {
        eyebrow: "Governance",
        title: "Piagam Audit",
        description: "Pusat dokumen audit internal dan tata kelola.",
        backgroundImageKey: "governance",
      },
      layout: [
        {
          blockType: "download-list",
          title: "Dokumen Audit",
          description: "Daftar dokumen audit yang tersedia untuk diunduh.",
          items: ["piagam-audit", "laporan-gcg-2024"],
        },
      ],
      attachments: ["piagam-audit"],
      legacySourceUrl: "https://bankdptaspen.co.id/piagam-audit/",
    },
    {
      title: "Brosur",
      slug: "brosur",
      fullPath: "/brosur/",
      pageType: "generic",
      excerpt: "Pusat materi promosi dan informasi produk dalam format brosur.",
      body: richText(
        paragraph("Halaman brosur menampilkan materi promosi produk. Pada implementasi final, galeri brosur dapat diperluas dengan template khusus bila dibutuhkan."),
      ),
      attachments: ["brosur-kredit"],
      legacySourceUrl: "https://bankdptaspen.co.id/brosur/",
    },
    {
      title: "Kontak",
      slug: "kontak",
      fullPath: "/kontak/",
      pageType: "contact",
      excerpt: "Informasi alamat kantor, nomor telepon, dan titik layanan.",
      hero: {
        eyebrow: "Kontak",
        title: "Jaringan Kantor dan Kontak",
        description: "Daftar kantor pusat dan cabang dapat dikelola tanpa perubahan kode.",
        backgroundImageKey: "network",
      },
      layout: [
        {
          blockType: "office-list",
          title: "Daftar Kantor",
          description: "Data kantor dikelola pada koleksi terpisah dan dapat dipanggil ulang ke berbagai halaman.",
          items: ["kantor-pusat-bekasi", "kantor-cabang-jakarta", "kantor-cabang-bandung"],
        },
      ],
      relatedOffices: ["kantor-pusat-bekasi", "kantor-cabang-jakarta", "kantor-cabang-bandung"],
      legacySourceUrl: "https://bankdptaspen.co.id/kontak/",
    },
    {
      title: "Karir",
      slug: "karir",
      fullPath: "/karir/",
      pageType: "career",
      excerpt: "Landing karir internal dengan embed portal rekrutmen eksternal.",
      body: richText(
        paragraph("Tahap awal mempertahankan pola hybrid: halaman pengantar dikelola di CMS, proses lamaran tetap diarahkan ke portal rekrutmen eksternal."),
      ),
      externalEmbedUrl: "https://bankdptaspen.co.id/karir/",
      legacySourceUrl: "https://bankdptaspen.co.id/karir/",
    },
    {
      title: "Whistle Blowing System",
      slug: "whistle-blowing-system",
      fullPath: "/whistle-blowing-system/",
      pageType: "wbs",
      excerpt: "Kanal pelaporan pelanggaran dengan akses back-office terbatas.",
      body: richText(
        paragraph("Formulir pelaporan WBS pada aplikasi baru hanya mengirim data ke koleksi internal yang dibatasi untuk peran tertentu."),
      ),
      legacySourceUrl: "https://bankdptaspen.co.id/whistle-blowing-system/",
    },
    {
      title: "Formulir Kredit",
      slug: "formulir-kredit",
      fullPath: "/formulir-kredit/",
      pageType: "lead-form",
      leadFormType: "credit",
      excerpt: "Formulir minat produk kredit.",
      body: richText(
        paragraph("Form ini mengirimkan data minat produk ke koleksi operasional sehingga tim internal dapat menindaklanjuti dari CMS."),
      ),
      legacySourceUrl: "https://bankdptaspen.co.id/formulir-kredit/",
    },
    {
      title: "Formulir Deposito",
      slug: "formulir-deposito",
      fullPath: "/formulir-deposito/",
      pageType: "lead-form",
      leadFormType: "deposit",
      excerpt: "Formulir minat produk deposito.",
      body: richText(
        paragraph("Tahap awal disediakan sebagai stub backend yang aman dan tercatat di koleksi operasional."),
      ),
      legacySourceUrl: "https://bankdptaspen.co.id/formulir-deposito/",
    },
    {
      title: "Formulir Tabungan",
      slug: "formulir-tabungan",
      fullPath: "/formulir-tabungan/",
      pageType: "lead-form",
      leadFormType: "savings",
      excerpt: "Formulir minat produk tabungan.",
      body: richText(
        paragraph("Data formulir dikirim ke koleksi internal untuk tindak lanjut operasional."),
      ),
      legacySourceUrl: "https://bankdptaspen.co.id/formulir-tabungan/",
    },
  ] satisfies SeedPage[],
  homepage: {
    hero: {
      eyebrow: "Banking Corporate Profile",
      title: "Website Corporate Profile yang Dikelola Internal",
      description:
        "Pengganti vendor site dengan arsitektur modern, CMS terstruktur, dan alur publikasi yang dapat dipertanggungjawabkan.",
      backgroundImageKey: "hero",
      primaryAction: {
        label: "Lihat Produk",
        href: "/kredit/",
      },
      secondaryAction: {
        label: "Hubungi Kami",
        href: "/kontak/",
      },
    },
    quickLinks: [
      { label: "Sekilas Tentang", href: "/sekilas-tentang/" },
      { label: "Pengurus", href: "/pengurus/" },
      { label: "Berita", href: "/berita" },
    ],
    featuredCategories: ["kredit", "tabungan", "deposito", "layanan"],
    featuredNews: [
      "peningkatan-kanal-informasi-publik",
      "pembaruan-struktur-publikasi-produk",
      "penguatan-tata-kelola-publikasi-korporasi",
    ],
    trustStatement: {
      title: "Publikasi formal, konsisten, dan dapat diaudit",
      description:
        "Seluruh halaman publik dibangun dari model konten yang terstruktur agar perubahan dapat ditelusuri, direviu, dan diterbitkan secara konsisten.",
      imageKey: "network",
    },
    serviceBanner: {
      title: "#Mudah dan Nyaman",
      imageKey: "hero",
    },
    seo: {
      title: "Bank DP Taspen | Corporate Profile dan Informasi Publik",
      description:
        "Platform publik Bank DP Taspen untuk profil perusahaan, produk, layanan, berita, publikasi, dan jaringan kantor.",
    },
  },
  redirects: REDIRECT_RULES.map((rule) => ({
    from: rule.from,
    to: rule.to,
    permanent: rule.permanent,
  })),
};

export type SampleSeedData = typeof sampleSeedData;
