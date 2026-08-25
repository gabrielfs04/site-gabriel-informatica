import { useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { Container } from './Container'
import { Button } from '../ui/Button'
import { COMPANY, NAV_LINKS, buildWhatsappLink } from '../../lib/constants'
import logo from '../../assets/brand/simbolo.png'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="" className="h-9 w-9" width={36} height={36} />
          <span className="text-lg font-bold text-ink-900">{COMPANY.name}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-600 transition-colors hover:text-primary-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={buildWhatsappLink()} target="_blank" rel="noreferrer" variant="whatsapp" size="sm" icon={<MessageCircle className="h-4 w-4" />}>
            WhatsApp
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-700 hover:bg-ink-100 md:hidden"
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
