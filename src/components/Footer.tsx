import { Github } from 'lucide-react'
import { LogoMark } from './Logo'

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.06] px-5 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2.5">
          <LogoMark size={28} />
          <div className="text-left">
            <p className="text-sm font-semibold text-cream">PublicStack</p>
            <p className="font-mono text-[10px] text-gray-600">high-velocity engineering studio</p>
          </div>
        </div>

        <nav className="flex items-center gap-6 text-xs text-gray-500">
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
          <a
            href="https://github.com/rajatpoddar"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-300"
          >
            <Github size={14} />
            GitHub
          </a>
        </nav>

        <p className="font-mono text-[11px] text-gray-600">© 2026 PublicStack · built by Rajat Poddar</p>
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
