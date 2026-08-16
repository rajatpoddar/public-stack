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
    ├── lib/contact.ts         # Central contact config (email, phone, WhatsApp)
    ├── lib/blog.ts            # Blog post content (add new posts here)
    ├── lib/useInView.ts       # One-shot intersection observer hook
    └── components/
        ├── Navbar.tsx         # Sticky blurred nav + mobile menu
        ├── Hero.tsx           # Badge, headline, CTAs, trust strip, niche specialty
        ├── PipelineDemo.tsx   # Interactive simulated CI/CD run
        ├── Services.tsx       # Bento grid (4 core services)
        ├── VelocityEngine.tsx # Proof of quality + animated timeline/stats
        ├── TechStack.tsx      # Toolbelt table of tooling + runtime profiles
        ├── Work.tsx           # Selected open-source work (github.com/rajatpoddar)
        ├── CaseStudies.tsx    # Problem → Solution → Result case studies (NregaBot, VBGRAMG)
        ├── Testimonials.tsx   # Client quotes (placeholder content — replace before live)
        ├── Pricing.tsx        # Starting prices per project type (₹)
        ├── Faq.tsx            # Accordion FAQ + WhatsApp CTA
        ├── Blog.tsx           # Blog section: post cards + modal reader (content in lib/blog.ts)
        ├── Contact.tsx        # Web3Forms inquiry form (name, email, phone, budget, message)
        ├── Privacy.tsx        # Privacy policy section
        ├── Footer.tsx
        ├── WhatsAppButton.tsx # Floating WhatsApp bubble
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

## Contact form (Web3Forms)

The inquiry form submits to [Web3Forms](https://web3forms.com) — a free service that emails
submissions to your inbox (no backend required). It also captures the client's phone/WhatsApp number.

### Setup (10 minutes, one-time)

1. Go to https://web3forms.com → enter **your email** (e.g. `hello@publicstack.in`) → copy the access key.
2. `cp .env.example .env.local` and set `VITE_WEB3FORMS_ACCESS_KEY=<your key>`.
3. (Recommended) In the Web3Forms dashboard → **Notifications**, add a second email if you want alerts
   on more than one address.
4. Rebuild/redeploy (the key is inlined at build time).

### Where does the lead actually go?

- **Email:** every submission is emailed to the address you entered during signup on web3forms.com
  (the key is bound to that email). Subject line is set to
  `New project brief from <Name> — <email>` so you can spot it instantly.
- **Dashboard inbox:** https://web3forms.com/dashboard → **Inbox** shows a timeline of every submission
  (name, email, phone, budget, message, timestamp) — nothing is lost even if an email goes to spam.
- **Tip:** mark the notification email as "not spam" in Gmail and add a filter
  (From: web3forms → label `Leads`) so new leads land in a dedicated folder.

### Without a key

If `VITE_WEB3FORMS_ACCESS_KEY` is missing, the form shows a fallback message pointing to
`hello@publicstack.in` — leads are never silently lost.

### Field → email mapping

| Form field             | Sent to Web3Forms as |
| ---------------------- | -------------------- |
| Name                   | `name`               |
| Work email             | `email` + `replyto`  |
| Phone / WhatsApp       | `phone`              |
| Budget                 | `budget`             |
| What are you building? | `message`            |

## Contact config

All contact details (email, WhatsApp number, pre-filled WhatsApp message) live in one place:
`src/lib/contact.ts`. The WhatsApp number must be in international format (country code + number,
no `+` or spaces) — update it there before going live. The floating WhatsApp button, footer links,
and pre-filled message all read from this file.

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
