import { ChevronDown } from 'lucide-react'
import { Section } from '../layout/Section'
import { Reveal } from '../ui/Reveal'
import { HOME_FAQS } from '../../lib/constants'

export function FaqPreview() {
  return (
    <Section
      id="faq"
      eyebrow="Dúvidas frequentes"
      title="Perguntas rápidas"
      description="Não achou o que procurava? Fale com a gente pelo WhatsApp."
    >
      <Reveal className="mx-auto max-w-3xl divide-y divide-ink-200 rounded-2xl border border-ink-200">
        {HOME_FAQS.map((faq) => (
          <details key={faq.question} className="group p-5 open:bg-ink-50 first:rounded-t-2xl last:rounded-b-2xl">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900 marker:content-none">
              {faq.question}
              <ChevronDown
                className="h-5 w-5 shrink-0 text-ink-400 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm text-ink-600">{faq.answer}</p>
          </details>
        ))}
      </Reveal>
    </Section>
  )
}
