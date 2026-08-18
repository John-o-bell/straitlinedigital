# Straitline Digital

One-page marketing site for Straitline Digital — a small Nova Scotia studio building websites, software and automation for local service businesses.

Built with Next.js (App Router), TypeScript and Tailwind CSS. No database, no CMS, no authentication.

## Getting started

```bash
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the development server              |
| `npm run build`     | Production build                          |
| `npm start`         | Serve the production build                |
| `npm run lint`      | ESLint (Next.js core-web-vitals + TS)     |
| `npm run typecheck` | TypeScript, no emit                       |

## Editing content

Almost all copy lives in `src/content/site.ts`: business details, navigation, hero, services, industries, example projects, process steps, about, and contact text. Components read from that file, so wording changes rarely require touching markup.

Key values to update before launch:

- `site.url` — used for canonical URL, Open Graph, sitemap and robots.
- `site.email` — used by every mailto link, including the prefilled "Free Website Review" subject.

## Structure

```
src/
  app/
    layout.tsx            Fonts, metadata, header/footer shell
    page.tsx              Section composition + JSON-LD
    globals.css           Design tokens (colors, fonts, animations)
    icon.svg              Favicon placeholder
    opengraph-image.tsx   Generated 1200x630 social image
    robots.ts, sitemap.ts
  components/
    Navbar, Hero, Services, Industries, Work,
    Process, About, WebsiteReviewCTA, Contact, Footer
    ui/                   Container, Section, Button, Wordmark
    visuals/              LineDiagram, ProjectPlaceholder
  content/site.ts         All site copy
  lib/                    cn helper, contact-form handling
```

## Replacing the example projects

`projects` in `src/content/site.ts` drives the Work section. Each entry supports:

- `title`, `type`, `description`
- `image` — optional path under `public/` (e.g. `/work/contractor.png`); a neutral placeholder is shown until one is set
- `href` — optional link, which renders a "View project" action

Remove the "Concept" framing in `Work.tsx` once real client work replaces the concepts.

## Contact form

The contact form POSTs to `/api/enquiry` and sends mail with [Resend](https://resend.com). Set these on Vercel (and in `.env.local` for local testing):

- `RESEND_API_KEY` — from [Resend API keys](https://resend.com/api-keys)
- `RESEND_FROM` — a from-address on a domain verified in Resend, e.g. `Straitline Digital <hello@straitlinedigital.ca>`

Messages are delivered to `site.email`. Reply-To is set to the visitor’s address.
