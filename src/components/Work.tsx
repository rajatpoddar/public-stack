import { ArrowRight, ArrowUpRight, FolderGit2 } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

const projects = [
  {
    name: 'NregaBot',
    repo: 'NregaBot',
    lang: 'Python',
    color: '#3776ab',
    desc: 'Desktop automation for the NREGA portal — eliminates manual data entry, processing, and verification. Saves hours and cuts human error.',
  },
  {
    name: 'VBGRAMG Training',
    repo: 'vbgramg-training',
    lang: 'TypeScript · Next.js',
    color: '#3178c6',
    desc: 'Official online examination portal for the Viksit Bharat – G RAM G training programme, built for DRDA Deoghar (Govt. of Jharkhand) — timed MCQ exams, anti-cheat, and a full admin dashboard.',
    href: 'https://deo.publicstack.in',
    live: 'deo.publicstack.in',
  },
  {
    name: 'botflix',
    repo: 'botflix',
    lang: 'JavaScript',
    color: '#f0db4f',
    desc: 'A beautiful, Netflix-style streaming interface for a personal Jellyfin media server — open-source and fully customizable.',
  },
  {
    name: 'Dynamic-Report-Nrega',
    repo: 'Dynamic-Report-Nrega',
    lang: 'Python · Streamlit',
    color: '#ff4b4b',
    desc: 'Interactive dashboard for MGNREGA dynamic-report data — advanced search, analytics, and one-click Excel export.',
  },
  {
    name: 'pwd',
    repo: 'pwd',
    lang: 'Python · Flask',
    color: '#009688',
    desc: 'A PIN-protected password manager built with Flask + vanilla JS — store, organize, and export credentials securely.',
  },
]

const moreRepos = ['waapi', 'HabitFlow', 'NMMS-Tracker', 'StreamX']

export default function Work() {
  return (
    <section id="work" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Eyebrow index="04" label="Selected work" />
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
                Tools we've built,{' '}
                <em className="font-serif font-normal italic text-gold-300">and shipped.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              A slice of the automation and product engineering behind PublicStack — published
              open-source under{' '}
              <a
                href="https://github.com/rajatpoddar"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-gold-400 transition-colors hover:text-gold-300"
              >
                github.com/rajatpoddar
              </a>
              .
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.repo} delay={i * 90}>
              <a
                href={project.href ?? `https://github.com/rajatpoddar/${project.repo}`}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/25 hover:bg-white/[0.03] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_24px_60px_rgba(0,0,0,0.5)] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2.5 font-mono text-sm font-medium text-cream">
                    <FolderGit2 size={16} className="text-gold-400" />
                    {project.name}
                    {project.live && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
                        <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse-dot" />
                        Live
                      </span>
                    )}
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-gray-600 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300"
                  />
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{project.desc}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.05] pt-4">
                  <span className="flex items-center gap-2 font-mono text-[11px] text-gray-400">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: project.color,
                        boxShadow: `0 0 8px ${project.color}55`,
                      }}
                    />
                    {project.lang}
                  </span>
                  <span className="font-mono text-[10px] text-gray-600 transition-colors group-hover:text-gold-500/70">
                    {project.live ? project.live : `rajatpoddar/${project.repo}`}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 sm:flex-row">
            <p className="font-mono text-xs text-gray-500">
              + {moreRepos.join(' · ')} · and 40+ more public repositories
            </p>
            <a
              href="https://github.com/rajatpoddar"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-gold-400 transition-colors hover:text-gold-300"
            >
              View all on GitHub
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
