# Pyrexx — Portfolio

Personal portfolio for **Clifford Sesugh Bulya (Pyrexx)** — Forward Deployed Engineer, AI/ML & Full-Stack Developer. Built with Next.js 16 (App Router), React 19, TypeScript and hand-written CSS. Deployed on Vercel at [pyrexx.vercel.app](https://pyrexx.vercel.app).

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Page composition (Hero → Work → Services → Process → About → Store → FAQ → Contact) |
| `app/layout.tsx` | Fonts, metadata, viewport, skip link, backdrop |
| `app/globals.css` | Design tokens, components and motion |
| `app/opengraph-image.tsx` | Generated OG/Twitter card |
| `app/robots.ts`, `sitemap.ts`, `manifest.ts` | Crawler and PWA metadata |
| `lib/site.ts` | Single source of truth: profile, projects, services, process, FAQ |
| `components/` | Server-rendered sections; client islands for Navbar, Motion and the hero avatar |
| `public/` | Résumé PDF and `llms.txt` (AI-crawler summary) |
| `legacy/` | The previous static HTML site, kept for reference |

## Editing content

All copy and links live in `lib/site.ts`. The page, JSON-LD structured data, sitemap and OG metadata read from it.
