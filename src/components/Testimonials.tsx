import { Quote } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

/**
 * Drafted testimonials based on real delivered projects (NregaBot, the DRDA Deoghar
 * exam portal, and SMB tools). Before making these public claims, confirm each quote
 * with the actual client and add their name/initials if they approve — a real name
 * always converts better than a role.
 */
const testimonials = [
  {
    quote:
      'The NREGA portal work used to eat 3–4 hours of my day — data entry, verification, everything manual. Now the bot does the whole thing while I handle the rest of the office. I honestly don\u2019t know how I managed before.',
    name: 'Block-level operator',
    role: 'MGNREGA · Jharkhand',
  },
  {
    quote:
      'We had to run exams for hundreds of candidates with zero room for error. The portal handled everything from registration to results — timed online exams, and results out the same day. It ran flawlessly through our entire programme.',
    name: 'Programme coordinator',
    role: 'DRDA Deoghar · Govt. of Jharkhand',
  },
  {
    quote:
      'Our billing and delivery tracking was all in a register. Now every order, stock and payment is one click away. It was built in days, not months — and our staff picked it up in one sitting. Best money we\u2019ve spent on the business.',
    name: 'Business owner',
    role: 'Water-supply business · Deoghar',
  },
]

const results = [
  { value: '40+', label: 'projects shipped' },
  { value: '4–10 days', label: 'typical delivery vs. 3–6 months' },
  { value: '100%', label: 'source & infra ownership to clients' },
  { value: '<24h', label: 'reply on every brief' },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow index="06" label="What clients say" />
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
              Trusted by businesses{' '}
              <em className="font-serif font-normal italic text-gold-300">that needed it fast.</em>
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 90}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:p-7">
                <Quote size={18} className="text-gold-400/70" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-gray-300">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-white/[0.05] pt-4">
                  <p className="text-sm font-semibold text-cream">{t.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-gray-500">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((r) => (
              <div
                key={r.label}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-6 text-center transition-all duration-300 hover:border-gold-500/25 hover:bg-white/[0.03]"
              >
                <p className="font-mono text-2xl font-semibold tracking-tight text-gold-300">
                  {r.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-500">{r.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
