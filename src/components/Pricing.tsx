import { ArrowRight, BadgeCheck, Clock } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

const tiers = [
  {
    name: 'Websites & landing pages',
    from: '₹15,000',
    time: '3–7 days',
    note: 'Business sites, portfolios, marketing pages',
  },
  {
    name: 'Automation bots & internal tools',
    from: '₹50,000',
    time: '1–2 weeks',
    note: 'Data-entry automation, RPA, dashboards, scraping',
  },
  {
    name: 'Business apps · billing / inventory / CRM',
    from: '₹1,50,000',
    time: '2–4 weeks',
    note: 'Multi-user web apps for shops & SMBs',
  },
  {
    name: 'Mobile apps · Android / iOS',
    from: '₹1,50,000',
    time: '3–6 weeks',
    note: 'Delivery, booking, and field-work apps',
  },
  {
    name: 'AI chatbots & agent integrations',
    from: '₹1,00,000',
    time: '1–3 weeks',
    note: 'GPT-powered assistants, workflow automation',
  },
  {
    name: 'Full SaaS platforms',
    from: '₹3,00,000',
    time: '6–10 weeks',
    note: 'Multi-tenant products with billing & admin',
  },
]

const assurances = [
  'Fixed quote — no hourly billing games',
  'Reply within 24h, quote within 48h',
  'First production build in days',
  'Source code & docs included',
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Eyebrow index="08" label="Starting prices" />
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
                Transparent prices.{' '}
                <em className="font-serif font-normal italic text-gold-300">No surprises.</em>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-400">
                Every project gets a fixed quote in 48 hours — scoped to your needs, not a
                cookie-cutter package. Below are typical starting points.
              </p>
            </div>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-gold-500/25 bg-gold-500/[0.06] px-5 py-3 text-sm font-semibold text-gold-300 transition-all duration-200 hover:border-gold-500/40 hover:bg-gold-500/[0.1] hover:text-gold-200 active:scale-[0.98]"
            >
              Get an exact quote
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 80}>
              <a
                href="#contact"
                className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/25 hover:bg-white/[0.03] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_24px_60px_rgba(0,0,0,0.5)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-cream">
                    {tier.name}
                  </h3>
                  <ArrowUpRightIcon />
                </div>
                <p className="mt-4 font-mono text-3xl font-semibold tracking-tight">
                  <span className="bg-gradient-to-r from-gold-200 via-gold-400 to-gold-600 bg-clip-text text-transparent">
                    {tier.from}
                  </span>
                  <span className="ml-1 text-xs text-gray-500">from</span>
                </p>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-gray-500">
                  <Clock size={12} className="text-gold-400" />
                  {tier.time}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{tier.note}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 sm:flex-row">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {assurances.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-1.5 font-mono text-[11px] text-gray-500"
                >
                  <BadgeCheck size={13} className="text-gold-400" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="font-mono text-[11px] text-gray-600">
              Hosting &amp; domain billed separately · GST invoice available
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ArrowUpRightIcon() {
  return (
    <ArrowRight
      size={15}
      className="mt-1 shrink-0 text-gray-600 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300"
    />
  )
}
