import { ArrowRight, Layers, ShieldCheck, Timer, Zap } from 'lucide-react'
import Reveal from './Reveal'
import PipelineDemo from './PipelineDemo'

const stats = [
  { icon: Timer, value: '~48h', label: 'to first production build' },
  { icon: ShieldCheck, value: '100%', label: 'source & infra ownership' },
  { icon: Zap, value: '<24h', label: 'reply on every brief' },
]

export default function Hero() {
  return (
    <section id="top" className="relative px-5 pb-24 pt-32 sm:px-6 sm:pt-36 lg:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/[0.06] px-4 py-1.5 text-xs font-medium text-gold-300">
              <Zap size={13} className="fill-gold-400 text-gold-400" />
              High-Velocity Software Studio
              <span className="h-1 w-1 rounded-full bg-gold-600/60" />
              <span className="font-mono text-[11px] text-gold-500/80">publicstack.in</span>
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-7 text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-cream sm:text-5xl xl:text-[3.85rem]">
              From Concept to Production-Grade Software in{' '}
              <em className="font-serif font-normal italic text-gold-300">Days.</em>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
              PublicStack builds custom business software, robust web &amp; mobile apps, internal
              tools, and backend automation pipelines — architected to enterprise standards,
              delivered with clean code, in days not months.
            </p>
            <p className="mt-4 font-mono text-xs text-gray-500">
              <span className="text-gold-400">Specialist in:</span> government portal automation ·
              NREGA software · exam &amp; training platforms · Indian SMB business tools
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-lg shadow-gold-500/25 transition-all duration-200 hover:bg-gold-400 hover:shadow-xl hover:shadow-gold-500/40 active:scale-[0.98]"
              >
                Start a Project
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#stack"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-gray-200 transition-all duration-200 hover:border-gold-500/30 hover:bg-white/[0.05] hover:text-cream active:scale-[0.98]"
              >
                <Layers size={16} className="text-gold-400" />
                View Stack &amp; Architecture
              </a>
            </div>
          </Reveal>

          <Reveal delay={380}>
            <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:gap-0 sm:divide-x sm:divide-white/[0.06]">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2.5 sm:px-8 sm:first:pl-0 sm:last:pr-0"
                >
                  <stat.icon size={15} className="shrink-0 text-gold-400" />
                  <span className="font-mono text-sm text-gold-200">{stat.value}</span>
                  <span className="text-xs text-gray-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delay={200}>
            <div className="relative lg:pl-8">
              <div
                aria-hidden
                className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-gold-500/[0.12] via-transparent to-transparent blur-2xl"
              />
              <PipelineDemo />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
