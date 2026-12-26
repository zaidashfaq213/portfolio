# Zaid Ashaq — Portfolio

Personal portfolio of Zaid Ashaq, Founder & CEO of [Zarox Solutions](https://zaroxsolutions.com).
Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (stop `npm run dev` first — both use .next/)
```

## Environment variables (`.env`)

| Name | Used by |
| --- | --- |
| `OPENAI_API_KEY` | AI chat assistant (`/api/chat`) |
| `NEXT_PUBLIC_SITE_URL` | Absolute URLs for social preview images |
| Mail settings read in `src/app/api/contact/route.ts` | Contact form |

## Editing content

All text, stats, projects, reviews and links live in **`src/lib/data.ts`**.

- Project screenshots: `public/projects/` (desktop `name.jpg`, mobile `name-m.jpg`)
- Profile photo: `public/images/logo.png`

## Structure

```
src/app/            pages: / about projects work stack reviews contact, plus API routes
src/components/     page sections, device mockups, motion primitives (ui/motion.tsx)
src/lib/data.ts     all content
```
