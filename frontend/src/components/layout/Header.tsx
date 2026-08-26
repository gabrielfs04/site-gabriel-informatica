import { useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { Container } from './Container'
import { Button } from '../ui/Button'
import { TubelightNavbar } from '../ui/TubelightNavbar'
import { COMPANY, NAV_LINKS, buildWhatsappLink } from '../../lib/constants'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { useScrolledPastHero } from '../../hooks/useScrolledPastHero'
import { cn } from '../../lib/cn'
import logo from '../../assets/brand/simbolo.png'

const SCROLLSPY_IDS = ['top', ...NAV_LINKS.map((link) => link.href.replace('#', ''))]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(SCROLLSPY_IDS)
  const scrolledPastHero = useScrolledPastHero('top', 80)
  const tone = scrolledPastHero ? 'contrast' : 'light'

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b backdrop-blur transition-colors duration-300',
        tone === 'light' ? 'border-ink-200 bg-white/90' : 'border-navy-light bg-navy/95',
      )}
    >
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="" className="h-9 w-9" width={36} height={36} />
          <span className={cn('text-lg font-bold transition-colors duration-300', tone === 'light' ? 'text-ink-900' : 'text-white')}>
            {COMPANY.name}
          </span>
        </a>

        <div className="hidden md:block">
          <TubelightNavbar items={NAV_LINKS} activeHref={`#${activeId}`} tone={tone} />
        </div>

        <div className="hidden md:block">
          <Button href={buildWhatsappLink()} target="_blank" rel="noreferrer" variant="whatsapp" size="sm" icon={<MessageCircle className="h-4 w-4" />}>
            WhatsApp
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            'inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors duration-300 md:hidden',
            tone === 'light' ? 'text-ink-700 hover:bg-ink-100' : 'text-white hover:bg-white/10',
          )}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-ink-200 bg-white px-4 py-4 md:hidden"
          aria-label="Navegação mobile"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink-700 hover:bg-ink-100"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            href={buildWhatsappLink()}
            target="_blank"
            rel="noreferrer"
            variant="whatsapp"
            className="mt-4 w-full"
            icon={<MessageCircle className="h-4 w-4" />}
          >
            Falar no WhatsApp
          </Button>
        </nav>
      )}
    </header>
  )
}
