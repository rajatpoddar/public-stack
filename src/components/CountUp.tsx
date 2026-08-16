import { useEffect, useState } from 'react'
import { useInView } from '../lib/useInView'

interface CountUpProps {
  to: number
  suffix?: string
  duration?: number
  className?: string
}

export default function CountUp({
  to,
  suffix = '',
  duration = 1400,
  className = '',
}: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4)
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(to * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])

  return (
    <span ref={ref} className={className}>
      {Math.round(value)}
      {suffix}
    </span>
  )
}
