import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, ChevronDown, Clock, Loader2, Mail, Send } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

const nextSteps = [
  { n: '01', title: 'Review', desc: 'We read your brief within hours and reply the same day.' },
  {
    n: '02',
    title: 'Architecture call',
    desc: 'A 30-minute call to scope stack, milestones, and fit.',
  },
  {
    n: '03',
    title: 'Fixed quote',
    desc: 'Timeline and pricing locked within 48 hours. No surprises.',
  },
  { n: '04', title: 'Build', desc: 'Your first production build ships in days, not months.' },
]

const inputCls =
  'w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-cream placeholder-gray-600 outline-none transition-all duration-200 focus:border-gold-500/50 focus:ring-2 focus:ring-gold-500/15'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-gray-500">
        {label}
      </span>
      {children}
    </label>
  )
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [brief, setBrief] = useState({ name: '', email: '', phone: '', message: '', budget: '' })

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setBrief((b) => ({ ...b, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!ACCESS_KEY) {
      setError('Form is not configured yet — please email us directly at hello@publicstack.in.')
      return
    }

    setSending(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('access_key', ACCESS_KEY)
      formData.append('name', brief.name)
      formData.append('email', brief.email)
      formData.append('phone', brief.phone)
      formData.append('budget', brief.budget)
      formData.append('message', brief.message)
      formData.append('subject', `New project brief from ${brief.name} — ${brief.email}`)
      formData.append('from_name', 'PublicStack Website')
      formData.append('replyto', brief.email)

      const res = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to send brief.')
      }
      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error && err.message !== 'Failed to fetch'
          ? err.message
          : 'Something went wrong sending the brief — please email hello@publicstack.in instead.',
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:p-12 lg:p-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-gold-500/[0.12] blur-[120px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-gold-600/[0.1] blur-[120px]"
            />

            <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left — pitch + next steps */}
              <div>
                <Eyebrow index="11" label="Start a project" />
                <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
                  Tell us what you're{' '}
                  <em className="font-serif font-normal italic text-gold-300">building.</em>
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-gray-400">
                  Send a brief and get a reply within 24 hours — including a proposed architecture,
                  timeline, and fixed quote. No discovery decks, no billing-by-the-hour games.
                </p>

                <div className="mt-10 space-y-6">
                  {nextSteps.map((step) => (
                    <div key={step.n} className="flex gap-4">
                      <span className="font-serif text-lg italic leading-none text-gold-400/90">
                        {step.n}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-cream">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-gray-400">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/[0.06] px-4 py-1.5 font-mono text-xs text-gold-300">
                  <Clock size={13} />
                  avg. reply &lt; 24h
                </div>
              </div>

              {/* Right — form / success */}
              <div>
                {submitted ? (
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-10 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
                      <CheckCircle2 size={28} className="text-emerald-400" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-cream">Brief received.</h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-400">
                      Thanks{brief.name ? `, ${brief.name.split(' ')[0]}` : ''}. We'll reply at{' '}
                      <span className="font-mono text-gray-300">{brief.email || 'your inbox'}</span>{' '}
                      within 24 hours with a plan, architecture, and a fixed quote.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setBrief({ name: '', email: '', phone: '', message: '', budget: '' })
                      }}
                      className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 transition-all hover:border-gold-500/30 hover:text-gold-300 active:scale-95"
                    >
                      Send another brief
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Name">
                        <input
                          name="name"
                          type="text"
                          required
                          value={brief.name}
                          onChange={handleChange}
                          placeholder="Ada Lovelace"
                          className={inputCls}
                        />
                      </Field>
                      <Field label="Work email">
                        <input
                          name="email"
                          type="email"
                          required
                          value={brief.email}
                          onChange={handleChange}
                          placeholder="ada@company.com"
                          className={inputCls}
                        />
                      </Field>
                    </div>

                    <Field label="Phone / WhatsApp">
                      <input
                        name="phone"
                        type="tel"
                        value={brief.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={inputCls}
                      />
                    </Field>

                    <Field label="What are you building?">
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={brief.message}
                        onChange={handleChange}
                        placeholder="e.g. An internal ERP for our logistics team, plus automation of our invoicing workflow…"
                        className={`${inputCls} resize-none`}
                      />
                    </Field>

                    <Field label="Budget">
                      <div className="relative">
                        <select
                          name="budget"
                          required
                          value={brief.budget}
                          onChange={handleChange}
                          className={`${inputCls} appearance-none pr-10 [&>option]:bg-ink-900`}
                        >
                          <option value="" disabled>
                            Select a range
                          </option>
                          <option value="under-50k">Under ₹50,000</option>
                          <option value="50k-2l">₹50,000 – ₹2,00,000</option>
                          <option value="2l-5l">₹2,00,000 – ₹5,00,000</option>
                          <option value="5l-plus">₹5,00,000+</option>
                          <option value="unsure">Not sure yet</option>
                        </select>
                        <ChevronDown
                          size={15}
                          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                        />
                      </div>
                    </Field>

                    {error && (
                      <p className="rounded-lg border border-red-500/25 bg-red-500/[0.06] px-4 py-2.5 text-xs leading-relaxed text-red-300">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={sending}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-lg shadow-gold-500/25 transition-all duration-200 hover:bg-gold-400 hover:shadow-xl hover:shadow-gold-500/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {sending ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          Sending brief…
                        </>
                      ) : (
                        <>
                          Send project brief
                          <Send
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        </>
                      )}
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-center text-xs text-gray-500">
                      <Mail size={12} className="text-gold-400" />
                      Prefer email?
                      <a
                        href="mailto:hello@publicstack.in"
                        className="font-medium text-gold-400 transition-colors hover:text-gold-300"
                      >
                        hello@publicstack.in
                      </a>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
