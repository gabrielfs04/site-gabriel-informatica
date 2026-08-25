import { MessageCircle } from 'lucide-react'
import { Section } from '../layout/Section'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { buildWhatsappLink } from '../../lib/constants'

export function QuoteCta() {
  return (
    <Section id="contato" tone="primary">
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Pronto para resolver o problema do seu computador?
        </h2>
        <p className="text-lg text-primary-100">
          Conte pra gente o que está acontecendo e receba um orçamento rápido, sem compromisso,
          direto no WhatsApp.
        </p>
        <Button
          href={buildWhatsappLink()}
          target="_blank"
          rel="noreferrer"
          variant="whatsapp"
          size="lg"
          icon={<MessageCircle className="h-5 w-5" />}
        >
          Solicitar orçamento agora
        </Button>
      </Reveal>
    </Section>
  )
}
