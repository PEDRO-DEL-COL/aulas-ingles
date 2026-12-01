import { RouteArc } from '@/components/brand/Decor'

import { WhatsAppCta } from './WhatsAppCta'

export function FinalCta() {
  return (
    <section
      aria-labelledby="titulo-cta"
      id="cta-final"
      className="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8"
    >
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
        <RouteArc className="absolute -right-4 bottom-2 w-64 text-gold/70 sm:w-96" />
        <div className="relative">
          <h2
            id="titulo-cta"
            className="font-heading text-3xl font-bold text-balance sm:text-4xl"
          >
            Vamos começar com uma conversa?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
            A aula experimental é um bate-papo para entender seus objetivos. Sem
            compromisso.
          </p>
          <div className="mt-8 flex justify-center">
            <WhatsAppCta
              size="lg"
              className="bg-background text-primary hover:bg-background/90"
            >
              Agendar aula experimental
            </WhatsAppCta>
          </div>
        </div>
      </div>
    </section>
  )
}
