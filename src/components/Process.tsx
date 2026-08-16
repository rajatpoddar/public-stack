import { ArrowRight, BadgeCheck, CheckCircle2, FileText, Phone, Rocket } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

const steps = [
  {
    icon: FileText,
    step: '01',
    title: 'Review',
    desc: 'We read your brief within hours and reply the same day with honest feedback.',
  },
  {
    icon: Phone,
    step: '02',
    title: 'Architecture call',
    desc: 'A 30-minute call to scope the stack, milestones, and fit — no jargon.',
  },
  {
    icon: CheckCircle2,
    step: '03',
    title: 'Fixed quote',
    desc: 'Timeline and pricing locked within 48 hours. Written scope, no surprises.',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Build & ship',
    desc: 'Your first production build ships in days, with demos every 2–3 days.',
  },
]

const assurances = [
  '50% advance · 50% on delivery',
  '30 days free bug-fixing',
  '100% source code ownership',
]

export default function Process() {
  return (
    <section id="process" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow index="07" label="How it works" />
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
              From brief to build in{' '}
              <em className="font-serif font-normal italic text-gold-300">four clear steps.</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-400">
              No discovery decks, no endless meetings. A simple, transparent process that gets your
              product shipped fast — and keeps you in control the whole way.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 90}>
              <div className="group relative h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/25 hover:bg-white/[0.03] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_24px_60px_rgba(0,0,0,0.5)] sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/20 bg-gold-500/[0.08]">
                    <s.icon size={18} className="text-gold-300" />
                  </span>
                  <span className="font-mono text-[11px] text-gray-600 transition-colors group-hover:text-gold-500/70">
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-5 text-[15px] font-semibold tracking-tight text-cream">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{s.desc}</p>
              </div>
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
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-ink-950 shadow-lg shadow-gold-500/25 transition-all duration-200 hover:bg-gold-400 hover:shadow-gold-500/40 active:scale-[0.98]"
            >
              Start your project
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
