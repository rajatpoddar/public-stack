import type { ReactNode } from 'react'
import { useInView } from '../lib/useInView'

interface RevealProps {
  children: ReactNode
  /** Transition delay in ms — use to stagger sibling elements. */
  delay?: number
  className?: string
}

/** Wraps content and fades/slides it in the first time it enters the viewport. */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
