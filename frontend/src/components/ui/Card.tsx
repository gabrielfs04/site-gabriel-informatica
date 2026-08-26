import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  hover?: boolean
  /** Renders an animated gradient blob glowing behind the card content. */
  glow?: boolean
  /** Runs a blue light animation around the card border. */
  borderBeam?: boolean
}

export function Card({
  children,
  className,
  hover = false,
  glow = false,
  borderBeam = false,
  ...props
}: CardProps) {
  if (!glow) {
    return (
      <div
        className={cn(
          'rounded-2xl border border-ink-200 bg-white p-6 shadow-soft',
          hover && 'transition-shadow duration-200 hover:shadow-lifted',
          borderBeam && 'border-beam',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft',
        hover && 'transition-shadow duration-200 hover:shadow-lifted',
        borderBeam && 'border-beam',
        className,
      )}
      {...props}
    >
      <div
        className="animate-blob absolute top-1/2 left-1/2 z-0 h-40 w-40 rounded-full bg-gradient-to-r from-primary-400 via-fuchsia-400 to-amber-400 opacity-70 blur-2xl"
        style={{ animationDuration: '9s' }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full rounded-2xl bg-white/90 p-7 backdrop-blur-xl">{children}</div>
    </div>
  )
}
