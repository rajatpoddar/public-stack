import type { ComponentType, ReactNode } from 'react'
import { Boxes, LayoutDashboard, Globe, Workflow } from 'lucide-react'
import Reveal from './Reveal'
import Eyebrow from './Eyebrow'

interface ServiceCardProps {
  icon: ComponentType<{ size?: number | string; className?: string }>
  index: string
  title: string
  desc: string
  tags: string[]
  glow: string
  span: string
  visual: ReactNode
}

function ServiceCard({
  icon: Icon,
  index,
  title,
  desc,
  tags,
  glow,
  span,
  visual,
}: ServiceCardProps) {
  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/25 hover:bg-white/[0.03] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_24px_60px_rgba(0,0,0,0.5)] sm:p-7 ${span}`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${glow}`}
      />
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/20 bg-gold-500/[0.08]">
          <Icon size={18} className="text-gold-300" />
        </span>
        <span className="font-mono text-[11px] text-gray-600 transition-colors group-hover:text-gold-500/70">
          {index}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-cream">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-400">{desc}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/[0.07] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[10px] text-gray-500 transition-colors group-hover:border-gold-500/20 group-hover:text-gold-500/80"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-auto pt-6">{visual}</div>
    </div>
  )
}

/** Mini bar chart — SaaS usage/scale visual. */
function BarChart() {
  return (
    <div className="flex h-20 items-end gap-1.5" aria-hidden>
      {[34, 52, 41, 66, 58, 82, 63, 92].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm bg-gradient-to-t from-gold-600/50 to-gold-400 transition-all duration-300 hover:from-gold-500 hover:to-gold-300"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

/** Mini kanban board — internal tooling visual. */
function Kanban() {
  const cols = [
    { t: 'todo', n: 3, c: 'bg-white/10' },
    { t: 'doing', n: 2, c: 'bg-gold-500/60' },
    { t: 'done', n: 4, c: 'bg-emerald-500/50' },
  ]
  return (
    <div className="grid grid-cols-3 gap-2" aria-hidden>
      {cols.map((col) => (
        <div key={col.t} className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
          <p className="font-mono text-[10px] text-gray-500">{col.t}</p>
          <div className="mt-2 flex flex-col gap-1.5">
            {Array.from({ length: col.n }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full ${col.c} transition-transform duration-200 hover:scale-x-110`}
                style={{ width: `${62 + ((i * 17) % 33)}%` }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Mini latency chart — edge performance visual. */
function Latency() {
  return (
    <div aria-hidden>
      <div className="flex h-12 items-end gap-1">
        {[70, 55, 82, 44, 62, 34, 50, 28, 40].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-gold-500/70 transition-all duration-300 hover:bg-gold-400"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <p className="mt-2.5 font-mono text-[10px] text-gray-500">
        <span className="text-gold-400">edge</span> · p95{' '}
        <span className="text-gold-400">42ms</span> · zero-JS hydration
      </p>
    </div>
  )
}

/** Mini agent workflow graph — automation visual. */
function AgentGraph() {
  return (
    <svg viewBox="0 0 300 64" className="mt-6 w-full max-w-sm" aria-hidden>
      <g stroke="rgba(255,255,255,0.12)" strokeWidth="1.2">
        <line x1="30" y1="28" x2="100" y2="16" />
        <line x1="30" y1="28" x2="100" y2="40" />
        <line x1="100" y1="16" x2="190" y2="28" />
        <line x1="100" y1="40" x2="190" y2="28" />
        <line x1="190" y1="28" x2="270" y2="16" />
        <line x1="190" y1="28" x2="270" y2="40" />
      </g>
      <g>
        <circle cx="30" cy="28" r="9" fill="#f2d797" />
        <circle cx="100" cy="16" r="7" fill="#e2b964" opacity="0.9" />
        <circle cx="100" cy="40" r="7" fill="#e2b964" opacity="0.9" />
        <circle cx="190" cy="28" r="7" fill="#cf9f45" opacity="0.9" />
        <circle cx="270" cy="16" r="7" fill="#a87e33" opacity="0.95" />
        <circle cx="270" cy="40" r="7" fill="#a87e33" opacity="0.95" />
      </g>
      <g className="fill-gray-500 font-mono text-[7px]">
        <text x="30" y="50" textAnchor="middle">
          trigger
        </text>
        <text x="100" y="56" textAnchor="middle">
          agent-a
        </text>
        <text x="190" y="50" textAnchor="middle">
          agent-b
        </text>
        <text x="270" y="54" textAnchor="middle">
          webhooks
        </text>
      </g>
    </svg>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow index="01" label="Core services" />
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
              Everything your business runs on.{' '}
              <em className="font-serif font-normal italic text-gold-300">Built fast.</em>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-400">
              One studio for the full product surface — from the SaaS you sell to the internal
              systems that keep it moving.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-6">
          <Reveal className="lg:col-span-4" delay={0}>
            <ServiceCard
              icon={Boxes}
              index="[01]"
              title="Custom Software & SaaS Platforms"
              desc="Full-stack products from whiteboard to production: multi-tenant architecture, auth, billing, and admin surfaces that scale with your growth."
              tags={['multi-tenant', 'billing', 'auth']}
              glow="bg-gold-500/[0.18]"
              span="h-full"
              visual={<BarChart />}
            />
          </Reveal>
          <Reveal className="lg:col-span-2" delay={120}>
            <ServiceCard
              icon={LayoutDashboard}
              index="[02]"
              title="Business Operations & Internal Tools"
              desc="ERPs, inventory systems, and dashboards that turn operational chaos into clean, structured workflows."
              tags={['ERP', 'dashboards', 'inventory']}
              glow="bg-gold-400/[0.15]"
              span="h-full"
              visual={<Kanban />}
            />
          </Reveal>
          <Reveal className="lg:col-span-2" delay={120}>
            <ServiceCard
              icon={Globe}
              index="[03]"
              title="Web, Mobile & Cloud Applications"
              desc="Blazing-fast web and mobile apps with sub-second loads, automated deploys, and infrastructure you can reason about — Android/iOS or PWA, as the product needs."
              tags={['mobile', 'PWA', 'edge CDN']}
              glow="bg-gold-300/[0.14]"
              span="h-full"
              visual={<Latency />}
            />
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0}>
            <ServiceCard
              icon={Workflow}
              index="[04]"
              title="Workflow Automations & AI Agent Integrations"
              desc="Automate repetitive operations and plug AI agents into your stack — pipelines that keep running your business while you sleep."
              tags={['webhooks', 'AI agents', 'RPA']}
              glow="bg-gold-600/[0.16]"
              span="h-full"
              visual={<AgentGraph />}
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
