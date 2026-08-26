import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import type { NavLink } from '../../lib/constants'

export type TubelightNavbarProps = {
  items: NavLink[]
  activeHref: string
  tone?: 'light' | 'contrast'
  className?: string
}

export function TubelightNavbar({ items, activeHref, tone = 'light', className }: TubelightNavbarProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-1 rounded-full border p-1 backdrop-blur-lg transition-colors duration-300',
        tone === 'light' ? 'border-ink-200 bg-ink-100/70' : 'border-white/15 bg-white/10',
        className,
      )}
    >
      {items.map((item) => {
        const isActive = activeHref === item.href

        return (
          <a
            key={item.href}
            href={item.href}
            className={cn(
              'relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300',
              isActive
                ? 'text-primary-600'
                : tone === 'light'
                  ? 'text-ink-600 hover:text-ink-900'
                  : 'text-white/75 hover:text-white',
            )}
          >
            {item.label}

            {isActive && (
              <motion.span
                layoutId="tubelight-lamp"
                className={cn(
                  'absolute inset-0 -z-10 rounded-full',
                  tone === 'light' ? 'bg-white shadow-sm' : 'bg-white/10',
                )}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <span className="absolute -top-1.5 left-1/2 h-1 w-6 -translate-x-1/2 rounded-t-full bg-primary-500">
                  <span className="absolute -top-2 -left-2 h-6 w-10 rounded-full bg-primary-500/30 blur-md" />
                </span>
              </motion.span>
            )}
          </a>
        )
      })}
    </div>
  )
}
