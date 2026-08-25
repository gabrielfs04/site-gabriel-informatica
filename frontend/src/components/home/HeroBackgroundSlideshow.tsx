import { useEffect, useState } from 'react'

const modules = import.meta.glob('../../assets/hero-background/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const IMAGES = Object.keys(modules)
  .sort()
  .map((key) => modules[key])

const INTERVAL_MS = 6500
const TRANSITION_MS = 1500

export function HeroBackgroundSlideshow() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (IMAGES.length < 2) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const id = setInterval(() => {
      setIndex((current) => (current + 1) % IMAGES.length)
    }, INTERVAL_MS)

    return () => clearInterval(id)
  }, [])

  if (IMAGES.length === 0) return null

  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      {IMAGES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          decoding="async"
          fetchPriority={i === 0 ? 'high' : 'low'}
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity ease-in-out"
          style={{ opacity: i === index ? 1 : 0, transitionDuration: `${TRANSITION_MS}ms` }}
        />
      ))}
    </div>
  )
}
