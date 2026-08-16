import { useEffect, useState } from 'react'
import { Check, Loader2, Play, RotateCcw } from 'lucide-react'

type Status = 'pending' | 'running' | 'done'

interface Step {
  label: string
  time: string
  log: string
}

const steps: Step[] = [
  { label: 'git push · detect changes', time: '0.2s', log: '12 commits from feat/billing-engine' },
  { label: 'typecheck & lint', time: '0.9s', log: 'tsc --noEmit · eslint · 0 errors' },
  { label: 'unit tests · 142 cases', time: '1.4s', log: '142/142 green · 98% coverage' },
  { label: 'build static bundle', time: '0.7s', log: 'vite build · 38.2 kB gzip' },
  {
    label: 'docker build · publicstack/web:1.4.2',
    time: '2.1s',
    log: 'cache hit · 2 layers pushed',
  },
  { label: 'deploy → global edge', time: '0.4s', log: 'live in 2.1s · app.publicstack.in' },
]

const TOTAL_TIME = '5.7s'
const STEP_INTERVAL = 620

/** Simulated CI/CD pipeline run — the interactive hero element. */
export default function PipelineDemo() {
  const [index, setIndex] = useState(0)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return
    if (index > steps.length) return
    const t = window.setTimeout(() => setIndex((i) => i + 1), STEP_INTERVAL)
    return () => window.clearTimeout(t)
  }, [index, running])

  const restart = () => {
    setIndex(0)
    setRunning(true)
  }

  const finished = index > steps.length
  const progress = Math.min((index / steps.length) * 100, 100)

  const statusOf = (i: number): Status => {
    if (index > i) return 'done'
    if (index === i) return 'running'
    return 'pending'
  }

  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-gold-500/15 bg-ink-900 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.05] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-xs text-gray-500">publicstack — deploy:main</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
            finished
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              : 'border-white/10 bg-white/5 text-gray-400'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${finished ? 'bg-emerald-400 animate-pulse-dot' : 'bg-gray-500'}`}
          />
          {finished ? 'LIVE' : 'SIMULATION'}
        </span>
      </div>

      {/* Steps */}
      <div className="space-y-0.5 px-4 py-4 sm:px-5">
        {steps.map((step, i) => {
          const status = statusOf(i)
          const active = status === 'running'
          return (
            <div key={step.label} className="flex items-start gap-3 py-1.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                {status === 'done' && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/15">
                    <Check size={11} className="text-emerald-400" strokeWidth={3} />
                  </span>
                )}
                {active && <Loader2 size={15} className="animate-spin text-gold-400" />}
                {status === 'pending' && <span className="h-1.5 w-1.5 rounded-full bg-white/15" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`truncate font-mono text-[13px] transition-colors duration-300 ${
                      active ? 'text-cream' : status === 'done' ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    {step.label}
                    {active && <span className="animate-blink ml-1 text-gold-400">▍</span>}
                  </span>
                  {status !== 'pending' && (
                    <span className="shrink-0 font-mono text-[11px] text-gray-500">
                      {step.time}
                    </span>
                  )}
                </div>
                {status !== 'pending' && (
                  <p
                    className={`mt-0.5 truncate font-mono text-xs transition-colors duration-300 ${
                      active ? 'text-gray-500' : 'text-gray-600'
                    }`}
                  >
                    {step.log}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="border-t border-white/[0.05] bg-white/[0.02] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                finished ? 'bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600' : 'bg-gold-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-[11px] text-gray-500">
            {finished ? `✓ done · ${TOTAL_TIME}` : `running · ${TOTAL_TIME} total`}
          </span>
          {finished ? (
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1 rounded-md border border-gold-500/25 bg-gold-500/[0.06] px-2.5 py-1 font-mono text-[11px] text-gold-300 transition-all hover:border-gold-500/40 hover:text-gold-200 active:scale-95"
            >
              <RotateCcw size={11} /> Re-run
            </button>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-gray-500">
              <Play size={10} /> auto
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
