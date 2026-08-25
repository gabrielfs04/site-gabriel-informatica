import type { LabelHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  children: ReactNode
  required?: boolean
}

export function Label({ children, required = false, className, ...props }: LabelProps) {
  return (
    <label className={cn('mb-1.5 block text-sm font-medium text-ink-700', className)} {...props}>
      {children}
      {required && <span className="ml-0.5 text-primary-600">*</span>}
    </label>
  )
}
