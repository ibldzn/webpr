# Bank DP Taspen Website Rebuild

Production-oriented scaffold for rebuilding the public-facing Bank DP Taspen company profile website as an internally managed web platform with a CMS.

Stack:

- `apps/web`: Next.js App Router + TypeScript + Tailwind CSS
- `apps/cms`: Payload CMS + PostgreSQL
- `packages/shared`: shared types, constants, and sample seed data
- `scripts/seed`: deterministic CMS bootstrap and placeholder upload assets
- `scripts/migrate`: audit and content import helpers restricted to `bankdptaspen.co.id`
- `infra/nginx`: reverse proxy example for local orchestration

## Why Payload

Payload fits this use case well because it is TypeScript-first, works cleanly with Next.js, supports drafts/versions/live preview/uploads/RBAC, and allows shared types plus local API seeding in a single codebase.

## Implemented Scope

- Public site scaffold with App Router, reusable components, SEO metadata, sitemap, robots, preview mode, and revalidation endpoint
- CMS scaffold with content collections, globals, audit logging hooks, drafts, uploads, and role model
- Seed script with representative Indonesian corporate content, sample products/pages/news/offices/executives, redirects, and placeholder uploads
- Migration scripts for auditing the current vendor site and generating normalized import artifacts
- Docker Compose for `web`, `cms`, `postgres`, and `nginx`

## Content Model

Globals:

- `site-settings`
- `primary-navigation`
- `footer`
- `homepage`
- `announcement-bar`
- `seo-defaults`
- `contact-settings`

Collections:

- `users`
- `media`
- `pages`
- `news`
- `product-categories`
- `products-services`
- `reports`
- `brochure-items`
- `executives`
- `offices`
- `career-postings`
- `download-files`
- `redirects`
- `audit-logs`
- `lead-submissions`
- `wbs-submissions`

Roles:

- `super-admin`: full access including users, redirects, and submissions
- `content-admin`: editorial CRUD + publish rights
- `editor`: create and edit drafts, upload media, no publish/system access
- `viewer`: read-only admin access

## Folder Structure

```text
.
├── apps
│   ├── cms
│   │   ├── payload.config.ts
│   │   └── src
│   │       ├── access
│   │       ├── collections
│   │       ├── fields
│   │       ├── globals
│   │       └── hooks
│   └── web
│       ├── app
│       ├── components
│       └── lib
├── infra
│   └── nginx
├── packages
│   └── shared
│       └── src
├── scripts
│   ├── migrate
│   └── seed
└── docker-compose.yml
```

## Environment Setup

1. Copy the root example file.

```bash
cp .env.example .env
```

2. Review these values before running:

- `DATABASE_URI`
- `PAYLOAD_SECRET`
- `PREVIEW_SECRET`
- `WEBHOOK_REVALIDATE_TOKEN`
- `FORM_SUBMISSION_SECRET`
- `SEED_SUPER_ADMIN_EMAIL`
- `SEED_SUPER_ADMIN_PASSWORD`

## Local Development

Install dependencies:

```bash
pnpm install
```

Start both apps locally:

```bash
pnpm dev
```

Default local URLs:

- Public web: [http://localhost:3000](http://localhost:3000)
- Payload CMS: [http://localhost:3001](http://localhost:3001)

## Docker Compose

Start the stack:

```bash
docker compose up --build
```

Services:

- `web` on port `3000`
- `cms` on port `3001`
- `postgres` on port `5432`
- `nginx` on port `80`

## Seed Data

Bootstrap the CMS with sample content and placeholder uploads:

```bash
pnpm seed
```

What gets seeded:

- site settings, navigation, footer, announcement bar, homepage
- company profile pages
- product categories and products
- news articles
- offices and executives
- career posting example
- redirects from `/index/` and `/test-form/`
- sample uploaded images and documents

If `SEED_SUPER_ADMIN_EMAIL` and `SEED_SUPER_ADMIN_PASSWORD` are set, the script will also create or update a `super-admin` user.

## Migration Workflow

The migration scripts are intentionally restricted to `https://bankdptaspen.co.id/`.

Audit the current site:

```bash
pnpm migrate:audit
```

Output:

- `scripts/migrate/output/audit-report.json`

Generate normalized import artifacts:

```bash
pnpm migrate:import
```

Output:

- `scripts/migrate/output/import-source.json`

Optionally write imported pages and posts into Payload as drafts:

```bash
IMPORT_WRITE=true pnpm migrate:import
```

Notes:

- The importer only stages `pages` and `news` automatically.
- Offices, executives, brochures, and document relationships still require manual review because vendor markup is inconsistent.
- Imported page bodies are stored as HTML strings for review; editorial normalization should happen before publication.

## Preview and Publishing

- Next.js preview endpoint: `/api/preview?secret=...&path=/target-path/`
- Revalidation endpoint: `/api/revalidate`
- Payload content hooks trigger on-demand revalidation using `WEBHOOK_REVALIDATE_URL` and `WEBHOOK_REVALIDATE_TOKEN`

## Forms

Implemented submission endpoints:

- `POST /api/forms/lead`
- `POST /api/forms/wbs`

Behavior:

- Lead forms forward to `lead-submissions`
- WBS forwards multipart form data to `wbs-submissions`
- CMS access to submissions is restricted to `super-admin` and `content-admin`

## Engineering Notes

- Shared sample data lives in [`packages/shared/src/sample-data.ts`](/Users/haytsam/Projects/webpr/packages/shared/src/sample-data.ts)
- CMS schema entrypoint is [`apps/cms/payload.config.ts`](/Users/haytsam/Projects/webpr/apps/cms/payload.config.ts)
- Public app entrypoints are under [`apps/web/app`](/Users/haytsam/Projects/webpr/apps/web/app)
- Audit logs are produced by hooks in [`apps/cms/src/hooks/createAuditLog.ts`](/Users/haytsam/Projects/webpr/apps/cms/src/hooks/createAuditLog.ts)

## Known Gaps and Manual Review Items

- Payload package versions and API signatures should be validated after `pnpm install`
- Migration scripts intentionally avoid brittle form interaction or external crawling
- Product calculator logic is scaffolded and marked as indicative; final formulas require business QA
- Sample uploads are placeholders and must be replaced with approved corporate assets and documents
- Final go-live content should preserve the audited public slugs and be reviewed page by page against the vendor site
