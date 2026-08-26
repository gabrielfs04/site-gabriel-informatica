import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { MessageCircle } from 'lucide-react'
import { Section } from '../layout/Section'
import { Reveal } from '../ui/Reveal'
import { Card } from '../ui/Card'
import { Label } from '../ui/Label'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Textarea } from '../ui/Textarea'
import { Button } from '../ui/Button'
import { HOW_IT_WORKS_STEPS, DIFFERENTIALS, SERVICES, buildWhatsappLink } from '../../lib/constants'

const INITIAL_FORM = { nome: '', email: '', telefone: '', servico: '', descricao: '' }

export function ProcessAndForm() {
  const [form, setForm] = useState(INITIAL_FORM)

  function handleChange(field: keyof typeof INITIAL_FORM) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setForm((prev) => ({ ...prev, [field]: value }))
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const servicoLabel =
      SERVICES.find((service) => service.id === form.servico)?.title ?? 'Ainda não sei / outro'

    const message = [
      'Olá! Gostaria de solicitar um orçamento.',
      '',
      `Nome: ${form.nome}`,
      `E-mail: ${form.email}`,
      `Telefone: ${form.telefone}`,
      `Serviço: ${servicoLabel}`,
      form.descricao ? `Descrição: ${form.descricao}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join('\n')

    window.open(buildWhatsappLink(message), '_blank', 'noopener,noreferrer')
    setForm(INITIAL_FORM)
  }

  return (
    <Section
      id="como-funciona"
      tone="shader"
      eyebrow="Como funciona"
      title="Do primeiro contato ao orçamento, sem complicação"
      description="Veja como funciona o atendimento, por que escolher a gente e peça um orçamento rápido logo abaixo."
    >
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-8">
        <div className="flex flex-col gap-8">
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-8">
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
              {HOW_IT_WORKS_STEPS.map((step, index) => {
                const Icon = step.icon
                return (
                  <Reveal key={step.title} delay={index * 120} className="text-center">
                    <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                      <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                      <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary-500 text-xs font-bold text-white">
                        {index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm text-primary-100/80">{step.description}</p>
                  </Reveal>
                )
              })}
            </div>
          </div>

          <div
            id="diferenciais"
            className="scroll-mt-24 rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-8"
          >
            <h3 className="text-center text-xl font-bold text-white sm:text-left">
              Por que escolher a Gabriel Informática
            </h3>
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {DIFFERENTIALS.map((item, index) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.title} delay={index * 80} className="text-center sm:text-left">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500 shadow-soft sm:mx-0">
                      <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                    </div>
                    <h4 className="mt-5 text-lg font-semibold text-white">{item.title}</h4>
                    <p className="mt-2 text-sm text-primary-100/80">{item.description}</p>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>

        <Reveal delay={160}>
          <Card className="shadow-xl ring-1 ring-white/10 lg:sticky lg:top-24">
            <h3 className="text-xl font-bold text-ink-900">Peça um orçamento rápido</h3>
            <p className="mt-2 text-sm text-ink-600">
              Preencha os dados abaixo e continue a conversa direto no WhatsApp.
            </p>

            <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
              <div>
                <Label htmlFor="quote-nome" required>
                  Nome completo
                </Label>
                <Input
                  id="quote-nome"
                  name="nome"
                  autoComplete="name"
                  required
                  value={form.nome}
                  onChange={handleChange('nome')}
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <Label htmlFor="quote-email" required>
                  E-mail
                </Label>
                <Input
                  id="quote-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="voce@email.com"
                />
              </div>

              <div>
                <Label htmlFor="quote-telefone" required>
                  Telefone celular
                </Label>
                <Input
                  id="quote-telefone"
                  name="telefone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={form.telefone}
                  onChange={handleChange('telefone')}
                  placeholder="(11) 91234-5678"
                />
              </div>

              <div>
                <Label htmlFor="quote-servico" required>
                  Tipo de serviço
                </Label>
                <Select
                  id="quote-servico"
                  name="servico"
                  required
                  value={form.servico}
                  onChange={handleChange('servico')}
                >
                  <option value="" disabled hidden>
                    Selecione um serviço
                  </option>
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                  <option value="outro">Outro / ainda não sei</option>
                </Select>
              </div>

              <div>
                <Label htmlFor="quote-descricao">Descrição do caso (opcional)</Label>
                <Textarea
                  id="quote-descricao"
                  name="descricao"
                  rows={3}
                  value={form.descricao}
                  onChange={handleChange('descricao')}
                  placeholder="Conte brevemente o que está acontecendo..."
                />
              </div>

              <Button
                type="submit"
                variant="whatsapp"
                size="lg"
                className="mt-2 w-full"
                icon={<MessageCircle className="h-5 w-5" />}
              >
                Enviar pelo WhatsApp
              </Button>
            </form>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
