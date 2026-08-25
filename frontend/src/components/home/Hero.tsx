import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '../ui/Button'
import { Typewriter } from '../ui/Typewriter'
import { HeroBackgroundSlideshow } from './HeroBackgroundSlideshow'
import { buildWhatsappLink } from '../../lib/constants'
import logoMono from '../../assets/brand/simbolo-mono.png'

const HERO_HEADLINE = 'Assistência técnica para o seu computador, com quem você confia'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-navy sm:min-h-[calc(100svh-5rem)]"
    >
      <HeroBackgroundSlideshow />

      <div
        className="absolute inset-0 z-[1] bg-gradient-to-br from-navy/95 via-navy/85 to-navy/70"
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 -right-32 z-[1] h-96 w-96 rounded-full bg-primary-500/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-24 z-[1] h-96 w-96 rounded-full bg-primary-700/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div>
            <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
              <Typewriter texts={[HERO_HEADLINE]} />
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-primary-100">
              Montagem, formatação, manutenção de notebooks e recuperação de dados. Suporte
              técnico rápido e transparente, direto pelo WhatsApp.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

          <div className="relative hidden lg:block">
            <a
              href="#servicos"
              aria-label="Ver serviços"
              className="group mx-auto flex h-80 w-80 items-center justify-center rounded-[2.5rem] bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:ring-white/20"
            >
              <img
                src={logoMono}
                alt="Símbolo Gabriel Informática"
                className="h-40 w-40 brightness-0 invert drop-shadow-lg transition-transform group-hover:scale-105"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
