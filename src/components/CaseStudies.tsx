import { ArrowUpRight, CheckCircle2, Hammer, TrendingUp } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

interface CaseStudy {
  name: string
  client: string
  tag: string
  tagColor: string
  problem: string
  solution: string
  result: string
  resultChips: string[]
  stack: string
  timeline: string
  href: string
  linkLabel: string
}

const caseStudies: CaseStudy[] = [
  {
    name: 'NregaBot',
    client: 'NREGA portal automation',
    tag: 'Government',
    tagColor: 'border-gold-500/25 bg-gold-500/[0.06] text-gold-300',
    problem:
      'Block-level operators spent hours every single day on manual data entry, processing, and verification inside the NREGA portal — slow, tedious, and riddled with human error.',
    solution:
      'A Python desktop automation bot that drives the portal end-to-end: extracts, processes, and verifies records automatically — no manual keystrokes, no retyping.',
    result:
      'Daily portal work that took hours now runs in minutes. Human error cut to near zero, and operators get their evenings back.',
    resultChips: ['hours/day saved', 'near-zero errors', 'desktop + Tauri'],
    stack: 'Python · PyAutoGUI · Tauri',
    timeline: 'Iterative — rebuilt over multiple releases',
    href: 'https://nregabot.com',
    linkLabel: 'nregabot.com',
  },
  {
    name: 'VBGRAMG Training Portal',
    client: 'DRDA Deoghar — Govt. of Jharkhand',
    tag: 'Government',
    tagColor: 'border-emerald-500/25 bg-emerald-500/[0.06] text-emerald-300',
    problem:
      'A state training programme needed to run exams for hundreds of candidates. Offline meant paper logistics, manual checking, and real cheating risk.',
    solution:
      'An online examination portal with timed MCQ exams, anti-cheat measures, and a full admin dashboard — candidates take exams from any device, results compute instantly.',
    result:
      'Live in production at deo.publicstack.in — the programme now runs exams digitally end-to-end, with automatic results and zero paper.',
    resultChips: ['live in production', 'timed MCQ + anti-cheat', 'admin dashboard'],
    stack: 'TypeScript · Next.js · PostgreSQL',
    timeline: 'Fast-track build · deployed live',
    href: 'https://deo.publicstack.in',
    linkLabel: 'deo.publicstack.in',
  },
]

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow index="05" label="Case studies" />
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
              Real problems.{' '}
              <em className="font-serif font-normal italic text-gold-300">Shipped solutions.</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-400">
              Not mockups — live systems running in production today. Here's how two of them went
              from problem to deployed.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.name} delay={i * 120}>
              <article className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/25 hover:bg-white/[0.03] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_24px_60px_rgba(0,0,0,0.5)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${cs.tagColor}`}
                    >
                      {cs.tag}
                    </span>
                    <span className="font-mono text-[10px] text-gray-600">{cs.client}</span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-gray-600 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300"
                  />
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-cream">{cs.name}</h3>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <Hammer size={15} className="mt-0.5 shrink-0 text-red-400/80" />
                    <p className="text-sm leading-relaxed text-gray-400">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-red-400/70">
                        Problem —{' '}
                      </span>
                      {cs.problem}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-gold-400" />
                    <p className="text-sm leading-relaxed text-gray-400">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-gold-400/80">
                        Solution —{' '}
                      </span>
                      {cs.solution}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <TrendingUp size={15} className="mt-0.5 shrink-0 text-emerald-400/80" />
                    <p className="text-sm leading-relaxed text-gray-400">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400/70">
                        Result —{' '}
                      </span>
                      {cs.result}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {cs.resultChips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/[0.07] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[10px] text-gray-500"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-white/[0.05] pt-4">
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] text-gray-600">stack · {cs.stack}</p>
                    <p className="font-mono text-[10px] text-gray-600">timeline · {cs.timeline}</p>
                  </div>
                  <a
                    href={cs.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-gray-200 transition-all hover:border-gold-500/30 hover:text-gold-300"
                  >
                    Visit live
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
