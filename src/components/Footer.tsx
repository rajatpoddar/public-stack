import { Github, Mail, MessageCircle, Phone } from 'lucide-react'
import { LogoMark } from './Logo'
import { CONTACT, whatsappUrl } from '../lib/contact'

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.06] px-5 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-10 lg:flex-row lg:items-start lg:gap-6">
          <div className="flex items-center gap-2.5">
            <LogoMark size={28} />
            <div className="text-left">
              <p className="text-sm font-semibold text-cream">PublicStack</p>
              <p className="font-mono text-[10px] text-gray-600">
                high-velocity engineering studio
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-gray-500">
            <a href="#services" className="transition-colors hover:text-gold-300">
              Services
            </a>
            <a href="#velocity" className="transition-colors hover:text-gold-300">
              Velocity
            </a>
            <a href="#stack" className="transition-colors hover:text-gold-300">
              Stack
            </a>
            <a href="#work" className="transition-colors hover:text-gold-300">
              Work
            </a>
            <a href="#case-studies" className="transition-colors hover:text-gold-300">
              Case Studies
            </a>
            <a href="#pricing" className="transition-colors hover:text-gold-300">
              Pricing
            </a>
            <a href="#blog" className="transition-colors hover:text-gold-300">
              Blog
            </a>
            <a href="#contact" className="transition-colors hover:text-gold-300">
              Contact
            </a>
            <a href="#privacy" className="transition-colors hover:text-gold-300">
              Privacy
            </a>
          </nav>

          <div className="flex flex-col items-center gap-2.5 text-xs lg:items-end">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-gold-300"
            >
              <Phone size={13} className="text-gold-400" />
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-gold-300"
            >
              <Mail size={13} className="text-gold-400" />
              {CONTACT.email}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-gold-300"
            >
              <MessageCircle size={13} className="text-gold-400" />
              WhatsApp us
            </a>
            <a
              href="https://github.com/rajatpoddar"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-gold-300"
            >
              <Github size={13} className="text-gold-400" />
              github.com/rajatpoddar
            </a>
          </div>
        </div>

        <p className="mt-10 text-center font-mono text-[11px] text-gray-600">
          © 2026 PublicStack · built by Rajat Poddar
        </p>
      </div>
      <p
        aria-hidden
        className="pointer-events-none mt-10 select-none text-center font-serif text-4xl italic text-white/[0.04] sm:text-6xl"
      >
        publicstack.in
      </p>
    </footer>
  )
}
