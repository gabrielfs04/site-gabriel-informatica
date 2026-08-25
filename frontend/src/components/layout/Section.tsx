import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Container } from './Container'

const TONE_CLASSES = {
  default: 'bg-ink-50',
  white: 'bg-white',
  primary: 'bg-primary-900 text-white',
} as const

export type SectionTone = keyof typeof TONE_CLASSES

export type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode
  tone?: SectionTone
  eyebrow?: string
  title?: string
  description?: string
}

export function Section({
  children,
  className,
  tone = 'default',
  eyebrow,
  title,
  description,
  id,
  ...props
}: SectionProps) {
  const isDark = tone === 'primary'
  return (
    <section id={id} className={cn('py-16 sm:py-20', TONE_CLASSES[tone], className)} {...props}>
      <Container>
        {(eyebrow || title || description) && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow && (
              <span
                className={cn(
                  'text-sm font-semibold uppercase tracking-wide',
                  isDark ? 'text-primary-300' : 'text-primary-600',
                )}
              >
                {eyebrow}
              </span>
            )}
            {title && (
              <h2
                className={cn(
                  'mt-2 text-3xl font-bold tracking-tight sm:text-4xl',
                  isDark ? 'text-white' : 'text-ink-900',
                )}
              >
                {title}
              </h2>
            )}
            {description && (
              <p className={cn('mt-4 text-lg', isDark ? 'text-primary-100' : 'text-ink-600')}>
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}
