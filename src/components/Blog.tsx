import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Calendar, Clock, X } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'
import { posts, type BlogPost } from '../lib/blog'

export default function Blog() {
  const [active, setActive] = useState<BlogPost | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!active) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActive(null)
        return
      }
      if (e.key !== 'Tab') return
      const panel = dialogRef.current
      if (!panel) return
      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [active])

  return (
    <section id="blog" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Eyebrow index="10" label="Blog" />
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
                Field notes on{' '}
                <em className="font-serif font-normal italic text-gold-300">building fast.</em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-400">
                Practical write-ups on automation, SMB software, and shipping projects — written for
                the people who buy software, not just the people who build it.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 90}>
              <button
                type="button"
                onClick={() => setActive(post)}
                className="group flex h-full w-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 text-left shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/25 hover:bg-white/[0.03] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_24px_60px_rgba(0,0,0,0.5)] sm:p-7"
              >
                <div className="flex items-center gap-3 font-mono text-[11px] text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} className="text-gold-400" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={12} className="text-gold-400" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-cream transition-colors group-hover:text-gold-200">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.05] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-400 transition-colors group-hover:text-gold-300">
                    Read
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Post reader modal */}
      {active && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-ink-950/85 px-4 py-10 backdrop-blur-sm sm:py-16"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-post-title"
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            className="relative w-full max-w-2xl rounded-3xl border border-white/[0.08] bg-ink-900 p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04),0_32px_80px_rgba(0,0,0,0.6)] outline-none sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close article"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 transition-colors hover:border-gold-500/30 hover:text-gold-300"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-3 font-mono text-[11px] text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={12} className="text-gold-400" />
                {active.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={12} className="text-gold-400" />
                {active.readTime}
              </span>
            </div>
            <h3
              id="blog-post-title"
              className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.02em] text-cream"
            >
              {active.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {active.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold-500/20 bg-gold-500/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-gold-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-6">
              {active.body.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-sm font-semibold tracking-tight text-gold-200">
                    {section.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{section.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-gold-500/20 bg-gold-500/[0.05] p-5">
              <p className="text-sm text-gray-300">
                Need something like this built?{' '}
                <a
                  href="#contact"
                  onClick={() => setActive(null)}
                  className="font-medium text-gold-300 underline-offset-2 hover:underline"
                >
                  Send us a brief
                </a>{' '}
                — we reply within 24 hours with a plan and a fixed quote.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
