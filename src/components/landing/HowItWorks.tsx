import { CalendarCheck, ClipboardList, MessageCircle, Video } from 'lucide-react'

import { Reveal } from '@/components/brand/Reveal'
import { cn } from '@/lib/utils'

import { SectionHeading } from './SectionHeading'

const steps = [
  {
    icon: MessageCircle,
    title: 'Conversa no WhatsApp',
    text: 'Você conta seu objetivo e combinamos o melhor horário.',
    tone: 'bg-ocean-soft text-primary',
  },
  {
    icon: CalendarCheck,
    title: 'Aula experimental',
    text: 'Um primeiro encontro para conhecer seu nível e o jeito de ensinar, sem compromisso.',
    tone: 'bg-terracotta-soft text-terracotta-text',
  },
  {
    icon: ClipboardList,
    title: 'Plano sob medida',
    text: 'Montamos frequência, conteúdo e metas de acordo com a sua rotina.',
    tone: 'bg-teal-soft text-teal-text',
  },
  {
    icon: Video,
    title: 'Aulas ao vivo no Google Meet',
    text: 'Aulas individuais. Materiais, tarefas e acompanhamento ficam na sua área do aluno.',
    tone: 'bg-gold-soft text-gold-text',
  },
]

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="titulo-como"
      className="relative scroll-mt-20 bg-muted pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="titulo-como" eyebrow="Como funcionam as aulas">
          Do primeiro contato à fluência, em quatro passos
        </SectionHeading>
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-12 hidden border-t-2 border-dashed border-terracotta/60 lg:block"
          />
          {steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 90}
              className="relative rounded-2xl bg-card p-6 shadow-sm ring-1 ring-border"
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'flex size-12 items-center justify-center rounded-2xl',
                    s.tone,
                  )}
                >
                  <s.icon className="size-6" aria-hidden="true" />
                </span>
                <span
                  aria-hidden="true"
                  className="font-heading text-4xl font-bold text-gold"
                >
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-primary">
                {s.title}
              </h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
