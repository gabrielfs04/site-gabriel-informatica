import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  hover?: boolean
}

export function Card({ children, className, hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-ink-200 bg-white p-6 shadow-soft',
        hover && 'transition-shadow duration-200 hover:shadow-lifted',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
