import Reveal from './Reveal'

const sections = [
  {
    title: 'What we collect',
    body: 'When you submit the contact form we receive the details you enter: name, email, phone/WhatsApp number, budget range, and your project message. We also collect basic, anonymous analytics if you have opted in to them (pages visited, approximate region) — never personal data.',
  },
  {
    title: 'How we use it',
    body: 'Your contact details are used for one purpose: to reply to your inquiry and discuss your project. We do not sell, rent, or share your information with any third party for marketing. Anonymous analytics are used to understand which pages visitors find useful.',
  },
  {
    title: 'Where it is stored',
    body: 'Form submissions are delivered to our email inbox and stored in the form service we use (Web3Forms). We keep inquiry records to maintain project history and for legal/tax purposes. Our site is static — we do not run our own database of visitors.',
  },
  {
    title: 'Your rights',
    body: 'You can ask us at any time to see, correct, or delete the information you submitted. Just write to hello@publicstack.in with your request and we will act on it within 7 days. You can also choose not to share optional fields (like your phone number) — the form still works.',
  },
  {
    title: 'Cookies & third parties',
    body: 'This site uses no tracking cookies of its own. If analytics are enabled, a privacy-respecting, cookie-free analytics script may be used. Outbound links (GitHub, WhatsApp, email) are governed by those services\u2019 own privacy policies.',
  },
  {
    title: 'Changes & contact',
    body: 'We may update this policy as the site evolves; the date below reflects the latest version. Questions about this policy? Reach us at hello@publicstack.in or +91 99394 44044.',
  },
]

export default function Privacy() {
  return (
    <section id="privacy" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-wider text-gold-400">Legal</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
            Privacy Policy
          </h2>
          <p className="mt-3 font-mono text-[11px] text-gray-500">
            PublicStack · publicstack.in · Last updated: 15 Aug 2026
          </p>
          <p className="mt-6 text-sm leading-relaxed text-gray-400">
            We collect as little as possible and use it only to serve you. This page explains what that
            means in plain language.
          </p>
        </Reveal>

        <div className="mt-10 space-y-8">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
                <h3 className="text-sm font-semibold text-cream">
                  <span className="mr-2 font-mono text-[11px] text-gold-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-center font-mono text-[11px] text-gray-600">
            Questions? <span className="text-gray-400">hello@publicstack.in</span> · +91 99394 44044
          </p>
        </Reveal>
      </div>
    </section>
  )
}
