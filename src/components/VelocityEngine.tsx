import { Braces, Check, Layers, Rocket, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'
import CountUp from './CountUp'
import Eyebrow from './Eyebrow'
import { useInView } from '../lib/useInView'

const pillars = [
  {
    icon: Layers,
    tag: '[architecture]',
    title: 'Modular architecture',
    desc: 'Small, composable services over monolithic blobs — easy to extend, easy to audit, easy to hand over.',
  },
  {
    icon: Braces,
    tag: '[type-safety]',
    title: 'Type-safe end to end',
    desc: 'TypeScript across the stack — edge cases caught at compile time, not in production.',
  },
  {
    icon: ShieldCheck,
    tag: '[security]',
    title: 'Security-first',
    desc: 'Least-privilege access, dependency scanning, and secrets management from the first commit.',
  },
  {
    icon: Rocket,
    tag: '[delivery]',
    title: 'Production-ready handoff',
    desc: 'CI/CD, observability, and documentation included in every single delivery.',
  },
]

const gates = [
  'CI enforced — typecheck, lint, tests on every push',
  'Preview environments — every PR deployable in minutes',
  'Secrets & dependency scanning — no drift, no leaks',
  'Observability & runbooks — logs, metrics, docs included',
]

function Timeline() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:p-7"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-cream">Delivery timeline</h3>
        <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500">
          same bar, faster
        </span>
      </div>
      <div className="mt-6 space-y-7">
        <div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-gray-400">Typical agency</span>
            <span className="font-mono text-xs text-gray-500">3–6 months</span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/5">
            <div className="h-full w-full rounded-full bg-white/15" />
          </div>
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-cream">PublicStack</span>
            <span className="font-mono text-xs font-semibold text-gold-300">4–10 days</span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600"
              style={{
                width: inView ? '24%' : '0%',
                transition: 'width 1.4s cubic-bezier(0.22,1,0.36,1) 0.15s',
              }}
            />
          </div>
        </div>
      </div>
      <p className="mt-6 border-t border-white/5 pt-4 font-mono text-[11px] text-gray-500">
        // enterprise-grade quality · compressed calendar
      </p>
    </div>
  )
}

function Gates() {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:p-7">
      <h3 className="text-sm font-semibold text-cream">Every handoff includes</h3>
      <ul className="mt-5 space-y-3.5">
        {gates.map((gate) => (
          <li key={gate} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
              <Check size={10} className="text-emerald-400" strokeWidth={3} />
            </span>
            <span className="text-sm text-gray-400">{gate}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function VelocityEngine() {
  const stats = [
    { to: 10, suffix: '×', label: 'faster delivery vs. typical agencies' },
    { to: 24, suffix: 'h', label: 'to a reply and a plan on your brief' },
    { to: 100, suffix: '%', label: 'test coverage target on every build' },
  ]

  return (
    <section id="velocity" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow index="02" label="The velocity engine" />
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
                Speed, without{' '}
                <em className="font-serif font-normal italic text-gold-300">compromise.</em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-400">
                Agencies stretch weeks into months. We compress them with engineering discipline —
                modular architecture, strict type-safety, and security baked in from the first
                commit, not bolted on at the end.
              </p>
            </Reveal>

            <div className="mt-10 space-y-7">
              {pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 90}>
                  <div className="group flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-500/20 bg-gold-500/[0.07] transition-colors duration-300 group-hover:border-gold-500/40">
                      <pillar.icon size={17} className="text-gold-300" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2.5">
                        <h3 className="text-[15px] font-semibold text-cream">{pillar.title}</h3>
                        <span className="font-mono text-[10px] text-gray-600">{pillar.tag}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{pillar.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:pt-16">
            <Reveal delay={120}>
              <Timeline />
            </Reveal>
            <Reveal delay={220}>
              <Gates />
            </Reveal>
          </div>
        </div>

        {/* Stats strip */}
        <Reveal delay={100}>
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-7 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/25 hover:bg-white/[0.03]"
              >
                <p className="font-mono text-4xl font-semibold tracking-tight">
                  <CountUp
                    to={stat.to}
                    suffix={stat.suffix}
                    className="bg-gradient-to-r from-gold-200 via-gold-400 to-gold-600 bg-clip-text text-transparent"
                  />
                </p>
                <p className="mt-2 text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
