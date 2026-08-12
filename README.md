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

### Any static host (Vercel / Netlify / Cloudflare Pages)

`npm run build`, then point any static host at `dist/`. No environment variables or server required.

### Own server / NAS via Docker

The repo includes a production-ready Docker setup (multi-stage build → Nginx):

```bash
# on the NAS (or any machine with Docker)
docker compose up -d --build
# site is now at http://<nas-ip>:8080
```

- `Dockerfile` — builds `dist/` with Node 22, serves with Nginx (gzip, long-cache hashed assets, security headers)
- `docker-compose.yml` — host port `8080` → container `80` (change if needed)
- `nginx.conf` — compression, caching, SPA fallback, security headers

To update: pull new code on the NAS and re-run `docker compose up -d --build`.

### Domain (publicstack.in)

DNS is managed on Cloudflare. Recommended: run a **Cloudflare Tunnel** (`cloudflared` container) on the NAS so `publicstack.in` reaches the container without opening any router ports, with automatic HTTPS. Alternative: port-forward host port (e.g. 80/443) on the router and point the Cloudflare record at your public IP.

## Real links

- GitHub: https://github.com/rajatpoddar (selected work links to live repos)
- Contact: hello@publicstack.in
