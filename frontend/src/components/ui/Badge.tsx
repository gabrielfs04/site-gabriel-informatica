import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

const TONE_CLASSES = {
  primary: 'bg-primary-100 text-primary-800',
  neutral: 'bg-ink-100 text-ink-700',
  success: 'bg-green-100 text-green-800',
} as const

export type BadgeTone = keyof typeof TONE_CLASSES

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode
  tone?: BadgeTone
}

export function Badge({ children, tone = 'primary', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium',
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
