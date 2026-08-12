# PublicStack — Landing Page

High-converting marketing site for **publicstack.in**, a high-velocity engineering studio.

## Architecture

- **Vite + React 19 + TypeScript** — instant dev server, zero SSR overhead, pure static output.
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — design tokens and dark-first UI system in CSS.
- **lucide-react** for icons; hand-rolled IntersectionObserver reveals + CSS keyframes for animation
  (no animation library — tiny bundle, zero runtime cost).
- Deploys as static files (`dist/`) to any host: Netlify, Vercel, GitHub Pages, S3 + CloudFront.

## Project structure

```
├── index.html                 # Entry, fonts, meta/OG tags
├── public/favicon.svg
└── src/
    ├── main.tsx               # React entry
    ├── App.tsx                # Shell + ambient background layer
    ├── index.css              # Tailwind v4 theme, keyframes, base styles
    ├── lib/useInView.ts       # One-shot intersection observer hook
    └── components/
        ├── Navbar.tsx         # Sticky blurred nav + mobile menu
        ├── Hero.tsx           # Badge, headline, CTAs, trust strip
        ├── PipelineDemo.tsx   # Interactive simulated CI/CD run
        ├── Services.tsx       # Bento grid (4 core services)
        ├── VelocityEngine.tsx # Proof of quality + animated timeline/stats
        ├── TechStack.tsx      # Toolbelt table of tooling + runtime profiles
        ├── Work.tsx           # Selected open-source work (github.com/rajatpoddar)
        ├── Contact.tsx        # Inquiry form with success state
        ├── Footer.tsx
        ├── CountUp.tsx        # Scroll-triggered number counter
        ├── Reveal.tsx         # Scroll-reveal wrapper
        └── Logo.tsx           # Brand mark
```

## Commands

```bash
npm install     # install dependencies
npm run dev     # local dev server
npm run build   # typecheck + production build → dist/
npm run preview # serve the production build locally
```

## Deploy

`npm run build`, then point any static host at `dist/`. No environment variables or server required.

## Real links

- GitHub: https://github.com/rajatpoddar (selected work links to live repos)
- Contact: hello@publicstack.in
