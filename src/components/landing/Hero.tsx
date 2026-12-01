import { HeroRoute } from '@/components/brand/Decor'
import { brand } from '@/config/brand'

import { WhatsAppCta } from './WhatsAppCta'

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="titulo-hero"
      className="relative overflow-hidden bg-background"
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-xl">
          <p className="font-script text-2xl text-terracotta-text sm:text-3xl">
            Aulas particulares online
          </p>
          <h1
            id="titulo-hero"
            className="mt-2 font-heading text-5xl leading-[1.08] font-bold text-balance text-primary sm:text-7xl"
          >
            {brand.tagline}
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Inglês que abre portas: aulas particulares online, individuais e sob medida
            para o seu objetivo e a sua rotina. Comece com uma aula experimental, sem
            compromisso.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <WhatsAppCta
              size="lg"
              className="bg-terracotta-text text-white hover:bg-terracotta-text/90"
            >
              Agendar aula experimental
            </WhatsAppCta>
            <a
              href="#como-funciona"
              className="inline-flex min-h-11 items-center rounded-full border-2 border-primary px-6 font-bold text-primary hover:bg-ocean-soft"
            >
              Veja como funciona
            </a>
          </div>
        </div>
        <HeroRoute className="mx-auto -mt-2 w-full max-w-sm lg:max-w-md" />
      </div>
      <div className="airmail-stripe h-2" aria-hidden="true" />
    </section>
  )
}
