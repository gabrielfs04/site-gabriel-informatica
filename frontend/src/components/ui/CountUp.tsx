import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView'

export type CountUpProps = {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

const easeOutQuad = (t: number) => t * (2 - t)

export function CountUp({ value, prefix = '', suffix = '', duration = 1200, className }: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()

    const tick = (now: number) => {
      if (prefersReducedMotion) {
        setDisplay(value)
        return
      }
      const progress = Math.min((now - start) / duration, 1)
      setDisplay(Math.round(easeOutQuad(progress) * value))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    let frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
