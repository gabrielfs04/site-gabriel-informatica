import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '../ui/Button'
import { Typewriter } from '../ui/Typewriter'
import { HeroBackgroundSlideshow } from './HeroBackgroundSlideshow'
import { buildWhatsappLink } from '../../lib/constants'

const HERO_HEADLINE = 'Assistência técnica para o seu computador, com quem você confia'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-navy sm:min-h-[calc(100svh-5rem)]"
    >
      <HeroBackgroundSlideshow />

      <div
        className="absolute inset-0 z-10 bg-gradient-to-br from-navy/90 via-navy/75 to-navy/60"
        aria-hidden="true"
      />
      <div
        className="animate-blob absolute -top-32 -right-32 z-20 h-96 w-96 rounded-full bg-gradient-to-r from-cyan-400 via-primary-400 to-fuchsia-400 opacity-70 mix-blend-screen blur-3xl"
        style={{ animationDuration: '18s' }}
        aria-hidden="true"
      />
      <div
        className="animate-blob absolute -bottom-40 -left-24 z-20 h-96 w-96 rounded-full bg-gradient-to-r from-amber-400 via-primary-500 to-cyan-400 opacity-70 mix-blend-screen blur-3xl"
        style={{ animationDuration: '22s', animationDelay: '-6s' }}
        aria-hidden="true"
      />

      <div className="relative z-30 mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
          <Typewriter texts={[HERO_HEADLINE]} />
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-100">
          Montagem, formatação, manutenção de notebooks e recuperação de dados. Suporte
          técnico rápido e transparente, direto pelo WhatsApp.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={buildWhatsappLink()}
            target="_blank"
            rel="noreferrer"
            variant="whatsapp"
            size="lg"
            icon={<MessageCircle className="h-5 w-5" />}
          >
            Peça seu orçamento
          </Button>
          <Button
            href="#servicos"
            variant="outline"
            size="lg"
            className="border-white/30 text-white hover:bg-white/10"
            icon={<ArrowRight className="h-5 w-5" />}
          >
            Ver serviços
          </Button>
        </div>
      </div>
    </section>
  )
}
