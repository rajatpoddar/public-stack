import { useState } from 'react'
import { ChevronDown, MessageCircle } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'
import { whatsappUrl } from '../lib/contact'

const faqs = [
  {
    q: 'How much does a project cost?',
    a: 'It depends on scope, but typical starting points are listed in the pricing section above — from ₹15,000 for a website to ₹3,00,000+ for a full SaaS platform. Send us your requirement and you get an exact fixed quote within 48 hours. No hourly billing, no hidden charges.',
  },
  {
    q: 'How fast can you start, and when will it be live?',
    a: 'We start within 2–3 days of the advance payment. Most projects ship in 1–4 weeks — you see a working first build within 48 hours of starting, and get updates every 2–3 days. Exact milestones are locked in the quote.',
  },
  {
    q: 'Will I own the source code?',
    a: 'Yes — 100%. The complete source code is handed over to you in a private GitHub repo after final payment, along with setup and deployment documentation. No lock-in, no license fees, no hostage situations.',
  },
  {
    q: 'Will you handle hosting and deployment?',
    a: "Yes, we set it up and show you how to maintain it. Hosting/domain costs are billed separately (typically ₹500–2,000/month) and stay in your name. You can use any provider — we don't force any platform.",
  },
  {
    q: 'What are the payment terms?',
    a: 'Standard terms: 50% advance to start, 50% on delivery. Milestone-based payments keep both sides comfortable — you approve each stage before we move on, so there are no surprises at the end.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Every delivery includes 30 days of free bug-fixing. After that, we offer affordable monthly maintenance (₹15,000–50,000/month depending on workload) or you can hand it to any developer — the code and docs make that easy.',
  },
  {
    q: 'What if I need changes after we start?',
    a: "Anything already in the agreed scope is included at the quoted price. New features get a separate small quote — we'll tell you the cost and time before building. Everything stays transparent and written down.",
  },
  {
    q: "I'm not technical — will that be a problem?",
    a: 'Not at all. We talk in business terms, not jargon. You tell us the problem, we handle all technical decisions. You get a simple dashboard to track progress and approve each milestone.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="text-center">
            <div className="flex justify-center">
              <Eyebrow index="09" label="FAQ" />
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
              Questions clients{' '}
              <em className="font-serif font-normal italic text-gold-300">usually ask.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-400">
              Anything else? Just ask — we reply within 24 hours.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <Reveal key={faq.q} delay={i * 50}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? 'border-gold-500/25 bg-white/[0.03]'
                      : 'border-white/[0.07] bg-white/[0.02]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span
                      className={`text-[15px] font-semibold tracking-tight ${isOpen ? 'text-gold-200' : 'text-cream'}`}
                    >
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={17}
                      className={`shrink-0 text-gold-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-gray-400">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={150}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-gray-400">
              Still have questions?{' '}
              <span className="text-gray-200">Chat with us directly — it's free and fast.</span>
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/25 transition-all duration-200 hover:bg-[#1fb958] hover:shadow-[#25D366]/40 active:scale-[0.98]"
            >
              <MessageCircle size={15} />
              Ask on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
