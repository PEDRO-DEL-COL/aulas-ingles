import { PlaneIcon, Postmark, Stamp } from '@/components/brand/Decor'
import { Reveal } from '@/components/brand/Reveal'
import { cn } from '@/lib/utils'

import { SectionHeading } from './SectionHeading'
import { usePublicSite } from './usePublicSite'

function Rating({ rating }: { rating: number }) {
  return (
    <p className="flex items-center gap-1">
      <span className="sr-only">Nota {rating} de 5</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <PlaneIcon
          key={n}
          className={cn('size-5', n <= rating ? 'text-primary' : 'text-border')}
        />
      ))}
    </p>
  )
}

export function Testimonials() {
  const { testimonials } = usePublicSite()
  if (testimonials.length === 0) return null
  return (
    <section
      id="depoimentos"
      aria-labelledby="titulo-depoimentos"
      className="scroll-mt-20"
    >
      <div className="airmail-stripe h-1.5" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading id="titulo-depoimentos" eyebrow="Depoimentos">
          Postais de quem estuda comigo
        </SectionHeading>
        <ul className="flex flex-wrap justify-center gap-6">
          {testimonials.map((t, i) => (
            <Reveal
              as="li"
              key={t.id}
              delay={(i % 6) * 90}
              className="relative flex w-full flex-col rounded-md border border-border bg-card p-6 pt-20 shadow-sm md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] lg:odd:-rotate-1 lg:even:rotate-1"
            >
              <Stamp className="absolute top-4 right-4" />
              <Postmark className="absolute top-8 right-12 w-14 text-terracotta/50" />
              {t.placeholder ? (
                <span className="mb-3 self-start rounded-full bg-warning-soft px-3 py-0.5 text-xs font-bold text-warning">
                  Exemplo — substituir por depoimento real
                </span>
              ) : null}
              {t.rating ? (
                <div>
                  <Rating rating={t.rating} />
                </div>
              ) : null}
              <blockquote className="mt-3 flex-1 font-heading text-lg italic">
                {t.text}
              </blockquote>
              <p className="mt-5 border-t border-dashed border-border pt-3">
                <strong className="font-script text-2xl font-bold text-primary">
                  {t.name}
                </strong>
                {t.context ? (
                  <span className="block text-sm text-muted-foreground">{t.context}</span>
                ) : null}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
