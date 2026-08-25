import { forwardRef } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: ReactNode
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, id, ...props }, ref) => {
    return (
      <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className={cn(
            'mt-0.5 h-5 w-5 shrink-0 rounded border-ink-300 text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500',
            className,
          )}
          {...props}
        />
        <span className="text-sm text-ink-700">{label}</span>
      </label>
    )
  },
)

Checkbox.displayName = 'Checkbox'
