# AR Digital Marketing website

The public website for AR Digital Marketing (digital marketing services, with offices in Dubai and India), plus a private content studio at `/admin` where the team edits blog posts, images and contact details.

- **Client:** AR Digital Marketing
- **Built and maintained by:** TechieNutpam
- **Launch status and remaining checks:** [PRODUCTION.md](PRODUCTION.md)

## Tech stack

- Next.js 16 (App Router; production builds use webpack) with React 19 and TypeScript in strict mode
- Tailwind CSS 4, global CSS (`app/globals.css`, `app/page-polish.css`) and CSS Modules
- GSAP and Framer Motion for animation
- MongoDB for the content studio: posts, uploaded images, site settings and editor sessions
- Tiptap rich-text editor, sharp (converts uploads to WebP), sanitize-html
- Zod and React Hook Form: the same validation runs in the browser and on the server
- Playwright, axe-core and Lighthouse for testing

## Requirements

- Node.js 20.9 or newer (`engines` in `package.json`)
- pnpm: `pnpm-lock.yaml` is the lockfile to install from
- MongoDB: a local `mongod` or MongoDB Atlas

## Install

```bash
pnpm install --frozen-lockfile
cp .env.example .env.local
```

Fill in `.env.local` (see [Environment variables](#environment-variables)). Never commit it.

## Run locally

```bash
pnpm dev
```

Open http://localhost:3000. Blog pages and `/admin` need MongoDB; without `MONGODB_URI` the site connects to `mongodb://127.0.0.1:27017`. Sign in to `/admin` with `CMS_ADMIN_EMAIL` and `CMS_ADMIN_PASSWORD`.

## Build and deploy

```bash
pnpm lint
pnpm build
pnpm start
```

- `pnpm build` runs `next build --webpack`: webpack avoids a Turbopack build timeout on Hostinger.
- `.npmrc` sets `node-linker=hoisted` so pnpm installs work on Hostinger.
- Set environment variables in the host's settings, not in committed files. `NEXT_PUBLIC_` values are built into the pages, so rebuild after changing one.
- Run `pnpm check:launch` before going live; [PRODUCTION.md](PRODUCTION.md) lists the checks that need a person.

## Environment variables

All names are in [`.env.example`](.env.example). Server-only values must never get a `NEXT_PUBLIC_` prefix.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | The live HTTPS domain. Used for canonical URLs, the sitemap and social previews. |
| `NEXT_PUBLIC_SITE_INDEXABLE` | Public | `true` only on the live site. Anything else marks every page `noindex` and blocks crawlers in `robots.txt` (use this for staging). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | Default business email. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public | Default WhatsApp number, with country code. |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_BEHANCE_URL` | Public | Default social profiles; blank ones are hidden. |
| `ENQUIRY_WEBHOOK_URL` | Server | HTTPS receiver (CRM or email relay) that the contact forms post to. |
| `ENQUIRY_WEBHOOK_TOKEN` | Server | Bearer token sent to that receiver. |
| `CMS_ADMIN_EMAIL`, `CMS_ADMIN_PASSWORD` | Server | Content studio login. The password must be at least 16 characters. |
| `MONGODB_URI` | Server | MongoDB connection string. |
| `MONGODB_DB` | Server | Database name (defaults to `ar_digital_marketing`). |
| `CMS_DATABASE_URL` | Server | Optional fallback, used only when `MONGODB_URI` is empty. |

Contact details and social links can also be changed in `/admin/settings`; saved values there replace the defaults above.

## Rendering strategy

- **Public pages: rendered on each request.** The shared header and footer read the contact settings from MongoDB (`lib/cms/settings.ts` calls `connection()`), so edits made in `/admin` appear at once without a rebuild. The cost is a database read on every page view.
- **Blog posts and `sitemap.xml`:** also dynamic (`force-dynamic`), so new and unpublished posts show or disappear straight away.
- **Built once at build time:** `robots.txt`, `manifest.webmanifest`, the icons and the Open Graph image.
- **No `loading.tsx`:** a streamed loading state would make a missing blog post answer HTTP 200 instead of 404.

## Project structure

```text
app/           Routes (App Router)
  (site)/      Inner pages: about, blogs, contact, portfolio, team, legal pages
  services/    Services index and the individual service pages
  admin/       Content studio (private, never indexed)
  api/         Enquiry form endpoint and admin image upload
components/    sections/ (homepage), pages/, services/, portfolio/, ui/, admin/
lib/           Site settings and copy, form validation, structured data, CMS data access (lib/cms)
hooks/         Shared React hooks
public/        Images, brand files and app icons
scripts/       Launch, smoke and performance checks
tests/         Playwright end-to-end and API tests
docs/          Production audit and image source notes
```

## Testing

```bash
pnpm test:e2e:local     # Playwright: Chromium and WebKit, desktop and mobile, plus API tests
```

That command starts the production server on port 3002 itself. For the other checks, start it yourself first:

```bash
pnpm start --port 3002
```

Then, in a second terminal:

```bash
pnpm test:smoke         # every page, links, metadata, 404s, security headers, form API
pnpm test:performance   # Lighthouse reports, saved in audit-results/
```

## Security notes

- Security headers (Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) are set in `next.config.ts`. A new third-party script, font, iframe or image host must be added to the Content-Security-Policy there, or browsers will block it.
- Contact forms are validated with Zod on the server, rejected if the hidden honeypot field is filled, rate-limited per visitor, and require a privacy consent tick.
- Uploaded images are re-encoded to WebP, renamed to random IDs and stored in MongoDB, never in the web root.
