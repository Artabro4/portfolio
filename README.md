# Antón Doporto — Portfolio

Personal portfolio of Antón Doporto (Artabro), Computer Engineering student at Universidade de Vigo.

🔗 **Live:** [antondoporto.vercel.app](https://antondoporto.vercel.app)

## Features

- Bilingual content (English / Spanish) with a lightweight custom i18n layer (`lib/i18n.tsx`)
- "Build log" of projects with an interactive circular carousel and detail panel
- Each project told as **problem → solution → result**, with stack and links
- Accessibility: skip link, reduced-motion support, keyboard navigation
- SEO: generated `sitemap.xml`, `robots.txt` and Open Graph image

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- [Motion](https://motion.dev) for animations
- Deployed on Vercel

## Project structure

```
app/          Routes, layout, metadata, sitemap, OG image
components/   UI sections (Hero, BuildLog, Stack, Newsletter, Contact…)
data/         site.ts (personal data & links) · projects.ts (all projects)
lib/          i18n and hooks
public/       Project images
```

To add or edit a project, change `data/projects.ts` only.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # production build
```

Optional: set `NEXT_PUBLIC_SITE_URL` to your final domain (used for metadata and sitemap).
