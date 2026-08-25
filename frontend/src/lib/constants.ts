import {
  Cpu,
  Gamepad2,
  HardDriveDownload,
  Laptop,
  DatabaseBackup,
  Sparkles,
  MonitorCog,
  AppWindow,
  Wrench,
  ShieldCheck,
  Clock,
  Award,
  MessageCircle,
  ClipboardCheck,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react'

export const COMPANY = {
  name: 'Gabriel Informática',
  slogan: 'Soluções em Tecnologia',
  city: 'Jundiaí',
  state: 'SP',
  whatsappNumber: '5511930704704',
  whatsappDefaultMessage: 'Olá! Gostaria de solicitar um orçamento.',
  email: 'gabrielfs.ti04@gmail.com',
  instagramUrl: 'https://www.instagram.com/gmaia.informatica/',
}

export function buildWhatsappLink(message: string = COMPANY.whatsappDefaultMessage): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encoded}`
}

export type NavLink = {
  label: string
  href: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
]

export type Service = {
  id: string
  slug: string
  title: string
  description: string
  icon: LucideIcon
  featured: boolean
}

export const SERVICES: Service[] = [
  {
    id: 'montagem-pc-gamer',
    slug: 'montagem-pc-gamer',
    title: 'Montagem de PC Gamer',
    description: 'Montagem personalizada com peças escolhidas para o seu orçamento e uso.',
    icon: Gamepad2,
    featured: true,
  },
  {
    id: 'formatacao-computador',
    slug: 'formatacao-computador',
    title: 'Formatação de Computador',
    description: 'Formatação completa com backup dos seus arquivos e reinstalação de programas.',
    icon: HardDriveDownload,
    featured: true,
  },
  {
    id: 'manutencao-notebook',
    slug: 'manutencao-notebook',
    title: 'Manutenção de Notebook',
    description: 'Diagnóstico e reparo de notebooks com problemas de hardware ou software.',
    icon: Laptop,
    featured: true,
  },
  {
    id: 'backup-recuperacao-dados',
    slug: 'backup-recuperacao-dados',
    title: 'Backup e Recuperação de Dados',
    description: 'Proteja seus arquivos ou recupere dados perdidos com segurança.',
    icon: DatabaseBackup,
    featured: true,
  },
  {
    id: 'montagem-computador',
    slug: 'montagem-computador',
    title: 'Montagem de Computadores',
    description: 'Montagem de computadores para uso doméstico, escritório ou trabalho.',
    icon: Cpu,
    featured: false,
  },
  {
    id: 'limpeza-manutencao',
    slug: 'limpeza-manutencao',
    title: 'Limpeza e Manutenção',
    description: 'Limpeza interna, troca de pasta térmica e manutenção preventiva.',
    icon: Sparkles,
    featured: false,
  },
  {
    id: 'instalacao-windows',
    slug: 'instalacao-windows',
    title: 'Instalação de Windows',
    description: 'Instalação e configuração completa do Windows original.',
    icon: MonitorCog,
    featured: false,
  },
  {
    id: 'instalacao-office',
    slug: 'instalacao-office',
    title: 'Instalação de Office/365',
    description: 'Instalação e configuração do Microsoft Office e Microsoft 365.',
    icon: AppWindow,
    featured: false,
  },
  {
    id: 'upgrades-suporte',
    slug: 'upgrades-suporte',
    title: 'Upgrades e Suporte Técnico',
    description: 'Upgrade de peças e suporte técnico contínuo para o seu equipamento.',
    icon: Wrench,
    featured: false,
  },
]

export const FEATURED_SERVICES = SERVICES.filter((service) => service.featured)

export type Differential = {
  title: string
  description: string
  icon: LucideIcon
}

export const DIFFERENTIALS: Differential[] = [
  {
    title: 'Atendimento rápido',
    description: 'Respostas ágeis e prazos claros, sem enrolação, direto pelo WhatsApp.',
    icon: Clock,
  },
  {
    title: 'Serviço garantido',
    description: 'Todo serviço realizado tem garantia. Se der problema, a gente resolve.',
    icon: ShieldCheck,
  },
  {
    title: 'Experiência comprovada',
    description: 'Anos de experiência atendendo clientes em Jundiaí e região.',
    icon: Award,
  },
]

export type HowItWorksStep = {
  title: string
  description: string
  icon: LucideIcon
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    title: 'Chame no WhatsApp',
    description: 'Conte o que está acontecendo com seu equipamento e receba atendimento rápido.',
    icon: MessageCircle,
  },
  {
    title: 'Diagnóstico e orçamento',
    description: 'Avaliamos o caso e enviamos um orçamento claro, sem compromisso.',
    icon: ClipboardCheck,
  },
  {
    title: 'Serviço com garantia',
    description: 'Executamos o serviço combinado e você recebe seu equipamento com garantia.',
    icon: CheckCircle2,
  },
]

export type FaqItem = {
  question: string
  answer: string
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Qual é o prazo médio de entrega dos serviços?',
    answer:
      'Depende do serviço: formatações e manutenções simples costumam ficar prontas em até 24h. Montagens e reparos mais complexos podem levar de 2 a 5 dias úteis. O prazo é sempre combinado antes de iniciarmos o serviço.',
  },
  {
    question: 'Como funciona o orçamento?',
    answer:
      'Você preenche o formulário de orçamento ou nos chama no WhatsApp contando o que precisa. Avaliamos o caso e respondemos com um valor e prazo estimados, sem compromisso.',
  },
  {
    question: 'Os serviços têm garantia?',
    answer:
      'Sim. Todos os serviços realizados possuem garantia. Caso o mesmo problema volte a ocorrer dentro do período de garantia, o reparo é refeito sem custo adicional.',
  },
]
