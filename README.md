# Nikhil Singh — Portfolio & Freelance Website

Personal portfolio and freelance web development site for **Nikhil Singh, Full Stack Developer**.
Built with Next.js (App Router), JavaScript/JSX, Tailwind CSS 4, Framer Motion and Lucide icons.

---

## Quick start

Requirements: **Node.js 20.9+** (developed on Node 22).

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Development server with hot reload   |
| `npm run build` | Production build                     |
| `npm run start` | Serve the production build           |
| `npm run lint`  | ESLint (Next.js core-web-vitals)     |

> `typescript` is listed as a dev dependency **only** because `eslint-config-next` requires it.
> The project itself contains no TypeScript files.

---

## Before you launch — things to fill in

Everything personal lives in **`src/config/site.js`**. Values still containing `your-` or
`example.com` are treated as *not configured* and are automatically hidden from the UI and
from structured data, so nothing fake is ever shown.

| Setting            | Where                                   | Notes                                              |
| ------------------ | --------------------------------------- | -------------------------------------------------- |
| Email              | `siteConfig.email`                      | Set to nikhil5023w@gmail.com — footer, contact, draft fallback |
| Phone              | `siteConfig.phone`                      | Optional — hidden when empty                       |
| Location           | `siteConfig.location`                   | Optional — also used as `areaServed` in schema     |
| GitHub / LinkedIn  | `siteConfig.social`                     | Hidden until real URLs are added                   |
| Profile photo      | `siteConfig.profileImage`               | Put e.g. `public/images/profile.jpg`, set `"/images/profile.jpg"` |
| Résumé             | `siteConfig.resumeUrl`                  | Shows a download button on /about when set         |
| Availability label | `siteConfig.availability`               | Toggle `open` true/false                           |
| Domain             | `NEXT_PUBLIC_SITE_URL` env var          | Defaults to https://nikhil5023w.vercel.app         |
| Search Console     | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`  | HTML-tag verification value only (or verify via DNS) |
| Journey copy       | `src/data/content.js` → `journey`       | Add your own specifics (no dates were invented)    |
| Legal pages        | `src/app/privacy-policy`, `terms-and-conditions` | Plain-language templates — have them reviewed |

### Enquiry form delivery (Gmail)

The contact form posts to `/api/enquiry`, which validates on the server and emails a plain-text
summary through **Gmail SMTP** (via `nodemailer`) using a **Google App Password**. Sender and
receiver are both `nikhil5023w@gmail.com`; the visitor's address is set as **Reply-To**, so you
answer by simply hitting Reply.

```
GMAIL_USER=nikhil5023w@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx   # Google App Password, not your normal password
CONTACT_TO_EMAIL=nikhil5023w@gmail.com   # optional, defaults to GMAIL_USER
```

Create the App Password at Google Account → Security → 2-Step Verification (must be on) →
App passwords. These variables are server-only — never prefix them with `NEXT_PUBLIC_`.

If they're **not** set, the form never pretends to succeed. It tells the visitor the message
wasn't sent and offers "Open email draft" (pre-filled) and "Copy my message".

Spam protection: hidden honeypot field, minimum fill time (3s), payload size cap and a
best-effort per-IP rate limit (5 per 10 minutes per server instance).

---

## Project structure

```
src/
  app/                     Routes (App Router) — Server Components by default
    layout.js              Fonts, global metadata, header/footer, Person + WebSite JSON-LD
    template.js            CSS page-entrance transition
    page.js                Homepage
    about/ process/ contact/ privacy-policy/ terms-and-conditions/
    services/              Overview + 6 static service routes (shared template)
    projects/[slug]/       Dynamic concept-project pages (SSG)
    blog/[slug]/           Dynamic articles (SSG)
    api/enquiry/route.js   Enquiry endpoint
    sitemap.js robots.js manifest.js opengraph-image.js apple-icon.js icon.svg not-found.js
  components/
    navigation/ footer/ home/ services/ projects/ blog/ contact/ shared/
  data/                    ← edit content here
    images.js              Photo registry (Unsplash) — swap any image in one place
    projects.js            Concept projects + mockup settings
    services.js            Six service pages
    blog.js                Articles (supports **bold** and [links](/path))
    content.js             Capabilities, reasons, industries, process, skills, journey
    navigation.js
  lib/
    seo.js                 Metadata + JSON-LD builders
    validation.js          Enquiry rules shared by client and server
    image-loader.js        Next/Image loader that resizes via Unsplash/Pexels CDNs
    utils.js
  config/site.js           ← personal details & placeholders
```

### Replacing concept projects with real work

Projects in `src/data/projects.js` are clearly labelled **Concept Project**. To add a real one,
copy an entry, set `status: "Client Project"` (shown with a different badge), update the copy and
images, and pick a `mockup.variant` (`listings`, `booking`, `store`, `hotel`, `dashboard`,
`corporate`, `learning`, `events`) — or replace the mockup with real screenshots.

---

## SEO implementation

- Unique title, description and canonical on every page via the Metadata API (`createMetadata`)
- Open Graph + Twitter cards for every page (page photo, or the generated default card)
- JSON-LD: `Person`, `WebSite` (all pages), `BreadcrumbList` (inner pages), `Service` + `FAQPage`
  (service pages), `ProfessionalService` (services overview, no invented address/ratings),
  `BlogPosting` (articles), `FAQPage` (process)
- `sitemap.xml` (31 URLs) and `robots.txt` generated from data; `/api/` disallowed
- Semantic landmarks, one `<h1>` per page, breadcrumbs, internal linking between services,
  projects and articles
- No location pages or location keywords — add them only for areas you actually serve

## Performance & accessibility notes

- All content pages are statically pre-rendered; only the header, filters, form and a few
  animation wrappers are client components
- Hero and page headings animate with CSS (not JS), so they never delay LCP
- Images are sized frames with `next/image` (no layout shift), resized by the image CDN
- Fonts are self-hosted via `next/font` (Geist, Geist Mono, Instrument Serif)
- `prefers-reduced-motion` respected globally (CSS + Framer `MotionConfig`)
- Skip link, visible focus styles, labelled form controls, `aria-invalid` / error descriptions

---

## Deployment (Vercel)

1. Push the repo to GitHub and import it in Vercel (framework preset: Next.js).
2. In **Project → Settings → Environment Variables** add `GMAIL_USER`, `GMAIL_APP_PASSWORD`,
   `CONTACT_TO_EMAIL` and `NEXT_PUBLIC_SITE_URL=https://nikhil5023w.vercel.app` (Production + Preview).
3. Redeploy (environment variables only apply to new deployments).
4. In Google Search Console, add the property, verify, and submit `https://your-domain/sitemap.xml`.

Any Node host works too: `npm run build && npm run start` (set `PORT` as needed).

## Image credits

Photography from [Unsplash](https://unsplash.com) under the Unsplash License. Interface mockups
for concept projects are coded components (`src/components/projects/ProjectMockup.jsx`).
