import type { HTMLAttributes, ReactNode } from 'react'
import { CheckCircle2, Info, TriangleAlert, XCircle } from 'lucide-react'
import { cn } from '../../lib/cn'

const TONE_CONFIG = {
  info: { classes: 'bg-primary-50 text-primary-800 border-primary-200', Icon: Info },
  success: { classes: 'bg-green-50 text-green-800 border-green-200', Icon: CheckCircle2 },
  warning: { classes: 'bg-amber-50 text-amber-800 border-amber-200', Icon: TriangleAlert },
  error: { classes: 'bg-red-50 text-red-800 border-red-200', Icon: XCircle },
} as const

export type AlertTone = keyof typeof TONE_CONFIG

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  tone?: AlertTone
}

export function Alert({ children, tone = 'info', className, ...props }: AlertProps) {
  const { classes, Icon } = TONE_CONFIG[tone]
  return (
    <div
      role="alert"
      className={cn('flex items-start gap-3 rounded-lg border p-4 text-sm', classes, className)}
      {...props}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  )
}
