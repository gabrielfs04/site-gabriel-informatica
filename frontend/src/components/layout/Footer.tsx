import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { Container } from './Container'
import { InstagramIcon } from '../icons/InstagramIcon'
import { COMPANY, NAV_LINKS, buildWhatsappLink } from '../../lib/constants'
import logo from '../../assets/brand/simbolo.png'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-200 bg-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="" className="h-9 w-9" width={36} height={36} />
            <span className="text-lg font-bold text-ink-900">{COMPANY.name}</span>
          </div>
          <p className="mt-4 text-sm text-ink-600">
            Manutenção, montagem e suporte técnico para computadores e notebooks em{' '}
            {COMPANY.city}, {COMPANY.state}.
          </p>
          <a
            href={COMPANY.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram da Gabriel Informática"
            className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink-100 text-ink-600 transition-colors hover:bg-primary-100 hover:text-primary-700"
          >
            <InstagramIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-500">Navegação</h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-ink-600 hover:text-primary-700">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-500">Contato</h3>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={buildWhatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-ink-600 hover:text-primary-700"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2 text-sm text-ink-600 hover:text-primary-700"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {COMPANY.email}
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm text-ink-600">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {COMPANY.city}, {COMPANY.state}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-500">Legal</h3>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href="/privacidade" className="text-sm text-ink-600 hover:text-primary-700">
                Política de Privacidade
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ink-200 py-6">
        <Container>
          <p className="text-center text-sm text-ink-500">
            © {year} {COMPANY.name}. Todos os direitos reservados.
          </p>
        </Container>
      </div>
    </footer>
  )
}
