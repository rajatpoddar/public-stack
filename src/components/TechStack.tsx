import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

interface Tool {
  name: string
  category: string
  color: string
}

const toolbelt: Tool[] = [
  { name: 'TypeScript', category: 'language', color: '#3178c6' },
  { name: 'Python', category: 'language', color: '#3776ab' },
  { name: 'React', category: 'frontend', color: '#61dafb' },
  { name: 'Vite', category: 'build tool', color: '#c9a227' },
  { name: 'Node.js', category: 'runtime', color: '#8cc84b' },
  { name: 'FastAPI', category: 'backend', color: '#009688' },
  { name: 'PostgreSQL', category: 'database', color: '#4169e1' },
  { name: 'Supabase', category: 'database', color: '#3ecf8e' },
  { name: 'Redis', category: 'cache', color: '#ff6b4a' },
  { name: 'Docker', category: 'infra', color: '#2496ed' },
  { name: 'GitHub Actions', category: 'ci/cd', color: '#f5c14e' },
  { name: 'AWS', category: 'cloud', color: '#ff9900' },
  { name: 'GraphQL', category: 'api', color: '#e10098' },
  { name: 'Prisma', category: 'orm', color: '#5a67d8' },
  { name: 'Terraform', category: 'infra', color: '#7b42bc' },
  { name: 'Playwright', category: 'testing', color: '#2ead33' },
]

const profiles = [
  {
    tag: '[backend]',
    items: 'Python · FastAPI · Node.js · PostgreSQL · Redis',
  },
  {
    tag: '[frontend]',
    items: 'TypeScript · React · Vite · Tailwind CSS',
  },
  {
    tag: '[data · devops]',
    items: 'Supabase · Docker · GitHub Actions · AWS · Terraform',
  },
]

export default function TechStack() {
  return (
    <section id="stack" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Eyebrow index="03" label="Stack & ecosystem" />
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
                Modern tools.{' '}
                <em className="font-serif font-normal italic text-gold-300">Zero lock-in.</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              The exact toolbelt we reach for by default — chosen to stay fast, secure, and easy to
              maintain.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
            <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
              {toolbelt.map((tool) => (
                <div
                  key={tool.name}
                  className="group flex items-center justify-between bg-ink-900/90 px-5 py-4 transition-colors duration-200 hover:bg-ink-800"
                >
                  <span className="flex items-center gap-3 font-mono text-sm text-gray-200">
                    <span
                      className="h-2 w-2 rounded-full transition-shadow duration-200 group-hover:shadow-[0_0_12px_4px_rgba(255,255,255,0.06)]"
                      style={{ backgroundColor: tool.color, boxShadow: `0 0 10px ${tool.color}44` }}
                    />
                    {tool.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-gray-600 transition-colors group-hover:text-gold-400/80">
                    {tool.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {profiles.map((profile, i) => (
            <Reveal key={profile.tag} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/20 hover:bg-white/[0.03]">
                <p className="font-mono text-[11px] text-gold-400">{profile.tag}</p>
                <p className="mt-3 font-mono text-[13px] leading-relaxed text-gray-300">
                  {profile.items}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
