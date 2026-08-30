# Samir Raj — Portfolio

Production-ready personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Build & start (production)

```bash
npm run build
npm run start
```

## Before deploying

Add your résumé at:

```
public/Samir_Raj_CV.pdf
```

The "Download CV" button in the hero section links to `/Samir_Raj_CV.pdf`. Until the file
is added, the button will 404 on click (you can delete `public/CV_PLACEHOLDER_README.txt`
once the real PDF is in place).

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. Framework preset: Next.js (auto-detected). No environment variables are required.
4. Deploy.

No backend, database, or API keys are needed — this is a static/SSR site.

## Project structure

```
app/                    # App Router entry (layout, page, globals.css)
components/
  sections/              # Top-level page sections (Hero, About, Experience, ...)
  projects/               # Project card, filter, and per-project SVG visuals
  ui/                      # Reusable primitives (SectionHeading, Reveal, icons)
lib/data.ts              # Single source of truth for all site content
public/                  # Static assets (favicon, CV placeholder)
```

Edit `lib/data.ts` to update any content — experience, projects, skills, achievements,
education, or certifications — without touching component code.
