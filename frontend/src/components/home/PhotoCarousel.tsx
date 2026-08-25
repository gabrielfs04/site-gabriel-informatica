import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'

/**
 * Carrossel "coverflow": a foto ativa fica grande e centralizada, as demais
 * aparecem como lâminas finas nas laterais. Adaptado do componente Originkit
 * "Coverflow Carousel" para React + Tailwind, sem dependências do editor Framer.
 */

const modules = import.meta.glob('../../assets/hero-background/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const IMAGES = Object.keys(modules)
  .sort()
  .map((key, i) => ({
    src: modules[key],
    alt: `Foto da assistência técnica Gabriel Informática ${i + 1}`,
  }))

type CarouselImage = { src: string; alt: string }

type Sizing = {
  restWidth: number
  restHeight: number
  activeWidth: number
  activeHeight: number
}

const BASE_SIZING = {
  activeWidth: 520,
  activeHeight: 340,
  restWidth: 160,
  restHeight: 220,
}
const BASE_GAP = 24
const BASE_ARROW_SIZE = 48
const DESIGN_WIDTH = 900
const MIN_SCALE = 0.36

const RENDER_RANGE = 6
const RADIUS = 3
const ARROW_POSITION = 94
const MOVE_DURATION = 0.5
const DWELL_SECONDS = 3
const ARROW_COLOR = '#1d4ed8'
const ARROW_BACKGROUND = '#ffffff'

// Distância sinalizada de `index` até o centro na posição `pos`, "enrolada"
// para (-count/2, count/2], garantindo um loop infinito e sem costura visível.
function relOf(index: number, pos: number, count: number): number {
  let rel = (((index - pos) % count) + count) % count
  if (rel > count / 2) rel -= count
  return rel
}

// Deslocamento horizontal (px) a partir do centro para uma distância `rel`.
function xForRel(rel: number, s: Sizing, gap: number): number {
  const ar = Math.abs(rel)
  const c1 = s.activeWidth / 2 + gap + s.restWidth / 2
  const pitch = s.restWidth + gap
  const mag = ar <= 1 ? ar * c1 : c1 + (ar - 1) * pitch
  return (rel < 0 ? -1 : 1) * mag
}

// 0 no centro (tamanho ativo) → 1 a um slot de distância (tamanho de lâmina).
function blendForRel(rel: number): number {
  return Math.min(Math.abs(rel), 1)
}

function Card({
  item,
  index,
  pos,
  count,
  range,
  sizing,
  gap,
  onSelect,
}: {
  item: CarouselImage
  index: number
  pos: MotionValue<number>
  count: number
  range: number
  sizing: Sizing
  gap: number
  onSelect: ((index: number) => void) | undefined
}) {
  const x = useTransform(pos, (p) => xForRel(relOf(index, p, count), sizing, gap))
  const opacity = useTransform(pos, (p) => {
    const ar = Math.abs(relOf(index, p, count))
    return ar <= range ? 1 : ar >= range + 1 ? 0 : 1 - (ar - range)
  })
  const zIndex = useTransform(pos, (p) => Math.round(1000 - Math.abs(relOf(index, p, count)) * 100))
  const width = useTransform(pos, (p) => {
    const a = blendForRel(relOf(index, p, count))
    return sizing.activeWidth + (sizing.restWidth - sizing.activeWidth) * a
  })
  const height = useTransform(pos, (p) => {
    const a = blendForRel(relOf(index, p, count))
    return sizing.activeHeight + (sizing.restHeight - sizing.activeHeight) * a
  })
  const borderRadius = useTransform(pos, (p) => {
    const a = blendForRel(relOf(index, p, count))
    const w = sizing.activeWidth + (sizing.restWidth - sizing.activeWidth) * a
    const h = sizing.activeHeight + (sizing.restHeight - sizing.activeHeight) * a
    return (RADIUS / 20) * (Math.min(w, h) / 2)
  })
  const boxShadow = useTransform(pos, (p) =>
    Math.abs(relOf(index, p, count)) < 0.5
      ? '0 24px 70px rgba(15,23,42,0.35), inset 0 0 0 1px rgba(255,255,255,0.06)'
      : '0 14px 40px rgba(15,23,42,0.25), inset 0 0 0 1px rgba(255,255,255,0.05)',
  )

  return (
    <motion.div
      onClick={onSelect ? () => onSelect(index) : undefined}
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        x,
        zIndex,
        opacity,
        cursor: onSelect ? 'pointer' : 'default',
      }}
    >
      <motion.div
        style={{
          x: '-50%',
          y: '-50%',
          width,
          height,
          borderRadius,
          overflow: 'hidden',
          background: '#e2e8f0',
          boxShadow,
        }}
      >
        <img
          src={item.src}
          alt={item.alt}
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        />
      </motion.div>
    </motion.div>
  )
}

function ArrowButton({
  side,
  onClick,
  size,
}: {
  side: 'left' | 'right'
  onClick: () => void
  size: number
}) {
  const isLeft = side === 'left'
  const inset = `calc((50% - ${size}px) * ${(100 - ARROW_POSITION) / 100})`
  return (
    <button
      type="button"
      aria-label={isLeft ? 'Foto anterior' : 'Próxima foto'}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      style={{
        position: 'absolute',
        top: '50%',
        [isLeft ? 'left' : 'right']: inset,
        transform: 'translateY(-50%)',
        width: size,
        height: size,
        borderRadius: '50%',
        border: 'none',
        background: ARROW_BACKGROUND,
        color: ARROW_COLOR,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        padding: 0,
        zIndex: 2000,
        boxShadow: '0 6px 18px rgba(15,23,42,0.25)',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      <svg
        width={size * 0.4}
        height={size * 0.4}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pointerEvents: 'none' }}
      >
        {isLeft ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
      </svg>
    </button>
  )
}

export function PhotoCarousel() {
  const count = IMAGES.length
  const prefersReducedMotion = useReducedMotion()

  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const width = el.offsetWidth
      if (width > 0) setScale(Math.min(1, Math.max(MIN_SCALE, width / DESIGN_WIDTH)))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const sizing: Sizing = useMemo(
    () => ({
      activeWidth: BASE_SIZING.activeWidth * scale,
      activeHeight: BASE_SIZING.activeHeight * scale,
      restWidth: BASE_SIZING.restWidth * scale,
      restHeight: BASE_SIZING.restHeight * scale,
    }),
    [scale],
  )
  const gap = BASE_GAP * scale
  const arrowSize = Math.max(36, BASE_ARROW_SIZE * scale)
  const stageHeight = sizing.activeHeight + 48

  const range = Math.max(1, Math.min(RENDER_RANGE, Math.floor(count / 2) - 1))

  const pos = useMotionValue(0)
  const targetRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const lastTRef = useRef<number | null>(null)
  const dwellAccRef = useRef(0)
  const reducedRef = useRef(prefersReducedMotion)
  reducedRef.current = prefersReducedMotion

  const tick = useCallback(
    (t: number) => {
      const last = lastTRef.current ?? t
      const dt = Math.min((t - last) / 1000, 1 / 30)
      lastTRef.current = t

      const cur = pos.get()
      const diff = targetRef.current - cur
      const step = (1 / MOVE_DURATION) * dt
      const arriving = reducedRef.current || Math.abs(diff) <= step

      if (arriving) {
        pos.set(targetRef.current)
        dwellAccRef.current += dt
        if (dwellAccRef.current >= DWELL_SECONDS) {
          dwellAccRef.current = 0
          targetRef.current += 1
        }
        rafRef.current = requestAnimationFrame(tick)
        return
      }

      pos.set(cur + Math.sign(diff) * step)
      rafRef.current = requestAnimationFrame(tick)
    },
    [pos],
  )

  const ensureRunning = useCallback(() => {
    if (rafRef.current == null) {
      lastTRef.current = null
      rafRef.current = requestAnimationFrame(tick)
    }
  }, [tick])

  const goNext = useCallback(() => {
    dwellAccRef.current = 0
    targetRef.current += 1
    ensureRunning()
  }, [ensureRunning])

  const goPrev = useCallback(() => {
    dwellAccRef.current = 0
    targetRef.current -= 1
    ensureRunning()
  }, [ensureRunning])

  const goTo = useCallback(
    (index: number) => {
      const cur = targetRef.current
      let d = index - cur
      d = ((d % count) + count) % count
      if (d > count / 2) d -= count
      dwellAccRef.current = 0
      targetRef.current = cur + d
      ensureRunning()
    },
    [ensureRunning, count],
  )

  useEffect(() => {
    if (count > 1) ensureRunning()
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [count, ensureRunning])

  if (count === 0) return null

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-4xl select-none outline-none"
      style={{ height: stageHeight, touchAction: 'pan-y' }}
    >
      <div className="absolute inset-0 overflow-hidden [isolation:isolate]">
        {IMAGES.map((item, i) => (
          <Card
            key={item.src}
            item={item}
            index={i}
            pos={pos}
            count={count}
            range={range}
            sizing={sizing}
            gap={gap}
            onSelect={goTo}
          />
        ))}
      </div>

      {count > 1 && (
        <>
          <ArrowButton side="left" onClick={goPrev} size={arrowSize} />
          <ArrowButton side="right" onClick={goNext} size={arrowSize} />
        </>
      )}
    </div>
  )
}
