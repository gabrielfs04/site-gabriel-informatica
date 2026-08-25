import { ArrowRight } from 'lucide-react'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { PhotoCarousel } from './PhotoCarousel'
import { FEATURED_SERVICES, buildWhatsappLink } from '../../lib/constants'

export function ServicesGrid() {
  return (
    <Section
      id="servicos"
      tone="white"
      eyebrow="Serviços"
      title="Como podemos te ajudar"
      description="Soluções completas para computadores e notebooks, do diagnóstico à entrega."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED_SERVICES.map((service, index) => {
          const Icon = service.icon
          return (
            <Reveal key={service.id} delay={index * 80}>
              <Card hover className="flex h-full flex-col">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100">
                  <Icon className="h-6 w-6 text-primary-700" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink-900">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-600">{service.description}</p>
                <a
                  href={buildWhatsappLink(`Olá! Gostaria de saber mais sobre: ${service.title}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
                >
                  Saiba mais
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Card>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-16">
        <PhotoCarousel />
      </Reveal>
    </Section>
  )
}
