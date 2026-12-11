# Krishan Kumar · Portfolio

My personal portfolio: a single-page site with an "aurora" look (drifting gradients behind frosted glass) in light and dark mode.

**Live:** https://portfolio-krishan-kumars-projects.vercel.app

![Portfolio screenshot](docs/screenshot.jpg)

## Features

- Hero with a rotating "building with…" word, count-up stats and a 3D project shot that flattens as you scroll
- Projects grid with filters (client work / full-stack / frontend), tilt cards and a case-study modal
- HubSpot expertise, experience timeline and grouped skill stack
- ⌘K / Ctrl K command palette to jump to sections and projects
- Contact form powered by EmailJS
- Light/dark theme (follows the system by default), reduced-motion support, SEO metadata and an Open Graph image

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Motion · next-themes · EmailJS · react-icons

## Run locally

Requires Node 26 (see `.nvmrc`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Environment variables

The contact form needs an EmailJS account. Create `.env.local`:

```bash
NEXT_PUBLIC_SERVICE_ID=your_service_id
NEXT_PUBLIC_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_PUBLIC_ID=your_public_key
```

The template receives `user_name`, `user_email` and `user_message`.

## Editing content

All text, projects, experience and skills live in [`src/data/portfolio.ts`](src/data/portfolio.ts). Project screenshots are hosted on UploadThing (the image URLs are in the data file). The resume button opens the PDF in `RESUME_PDF` (hosted on UploadThing). Set it to `null` to link LinkedIn instead.
