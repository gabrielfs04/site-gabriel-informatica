import { useEffect, useState } from 'react'

export function useScrolledPastHero(heroId: string, offsetPx: number): boolean {
  const [scrolledPast, setScrolledPast] = useState(false)

  useEffect(() => {
    const hero = document.getElementById(heroId)
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => setScrolledPast(!entry.isIntersecting),
      { rootMargin: `-${offsetPx}px 0px 0px 0px`, threshold: 0 },
    )

    observer.observe(hero)
    return () => observer.disconnect()
  }, [heroId, offsetPx])

  return scrolledPast
}
