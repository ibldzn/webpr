import path from "node:path";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { AuditLogs } from "./src/collections/AuditLogs";
import { BrochureItems } from "./src/collections/BrochureItems";
import { CareerPostings } from "./src/collections/CareerPostings";
import { DownloadFiles } from "./src/collections/DownloadFiles";
import { Executives } from "./src/collections/Executives";
import { LeadSubmissions } from "./src/collections/LeadSubmissions";
import { Media } from "./src/collections/Media";
import { News } from "./src/collections/News";
import { Offices } from "./src/collections/Offices";
import { Pages } from "./src/collections/Pages";
import { ProductCategories } from "./src/collections/ProductCategories";
import { ProductsServices } from "./src/collections/ProductsServices";
import { Redirects } from "./src/collections/Redirects";
import { Reports } from "./src/collections/Reports";
import { Users } from "./src/collections/Users";
import { WBSSubmissions } from "./src/collections/WBSSubmissions";
import { AnnouncementBar } from "./src/globals/AnnouncementBar";
import { ContactSettings } from "./src/globals/ContactSettings";
import { Footer } from "./src/globals/Footer";
import { Homepage } from "./src/globals/Homepage";
import { PrimaryNavigation } from "./src/globals/PrimaryNavigation";
import { SeoDefaults } from "./src/globals/SeoDefaults";
import { SiteSettings } from "./src/globals/SiteSettings";

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: " | CMS Bank DP Taspen",
    },
  },
  collections: [
    Users,
    Media,
    Pages,
    News,
    ProductCategories,
    ProductsServices,
    Reports,
    BrochureItems,
    Executives,
    Offices,
    CareerPostings,
    DownloadFiles,
    Redirects,
    AuditLogs,
    LeadSubmissions,
    WBSSubmissions,
  ],
  globals: [
    SiteSettings,
    PrimaryNavigation,
    Footer,
    Homepage,
    AnnouncementBar,
    SeoDefaults,
    ContactSettings,
  ],
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI ?? "",
    },
  }),
  secret: process.env.PAYLOAD_SECRET ?? "replace-me",
  sharp,
  cors: [
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ],
  csrf: [
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ],
  typescript: {
    outputFile: path.resolve(process.cwd(), "payload-types.ts"),
  },
});
