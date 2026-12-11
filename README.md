# Saket Mani Trivedi — Portfolio

A ready-to-run **Next.js 15** (App Router) portfolio site built from Saket Mani Trivedi's LinkedIn profile — about, experience, initiatives, skills, education and activity.

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS 3.4** with a custom dark theme
- **next/font** — Inter (body) + Fraunces (display)
- Zero runtime dependencies beyond React/Next — no UI kit, no animation library

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Type check:

```bash
npm run typecheck
```

## Project structure

```
.
├── public/
│   └── saket-portrait.jpg      # profile photo
├── src/
│   ├── app/
│   │   ├── globals.css         # theme tokens, ambient background, reveal + timeline styles
│   │   ├── layout.tsx          # fonts, metadata, skip-link, background layers
│   │   └── page.tsx            # section composition
│   ├── components/
│   │   ├── Nav.tsx             # sticky nav + mobile menu
│   │   ├── Hero.tsx            # name, headline, stats, portrait
│   │   ├── About.tsx           # about copy + role mandate quote
│   │   ├── Experience.tsx      # timeline of 6 roles
│   │   ├── Initiatives.tsx     # projects / programmes grid
│   │   ├── Skills.tsx          # 20 skills in 4 groups
│   │   ├── Education.tsx       # 4 entries
│   │   ├── Activity.tsx        # focus areas + LinkedIn activity CTA
│   │   ├── Footer.tsx          # links + colophon
│   │   ├── Reveal.tsx          # IntersectionObserver scroll reveal
│   │   └── SectionHeading.tsx  # shared section header
│   └── lib/
│       └── profile.ts          # ALL content lives here — edit this file
└── tailwind.config.ts
```

## Editing content

Every piece of copy, every role, skill and link is in **`src/lib/profile.ts`**. Change it there and the whole site updates — no component edits needed.

To swap the photo, replace `public/saket-portrait.jpg` (keep a 2:3 portrait ratio for the best crop).

## Accessibility & performance

- Semantic landmarks (`header` / `main` / `section` / `footer`), one `h1`, labelled sections
- Skip-to-content link, visible focus rings, `aria-expanded` on the mobile menu
- All decorative SVG and background layers are `aria-hidden`
- `prefers-reduced-motion` disables reveals, float and smooth scrolling
- `next/image` with explicit dimensions and `priority` on the hero portrait (no layout shift)
- Static prerendered page — no client-side data fetching

## Deploy

Works as-is on Vercel (`vercel`), Netlify, or any Node host:

```bash
npm run build && npm start
```
