import { Award, BriefcaseBusiness, Check, GraduationCap, Languages } from 'lucide-react'
import { useState } from 'react'

import { Postmark, Stamp } from '@/components/brand/Decor'
import { Monogram } from '@/components/brand/Logo'
import { Reveal } from '@/components/brand/Reveal'
import { brand } from '@/config/brand'

import { SectionHeading } from './SectionHeading'
import { usePublicSite } from './usePublicSite'

function initials(name: string) {
  const parts = name.replace(/[[\]]/g, '').split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : ''
  return (first + last).toUpperCase()
}

export function About() {
  const { about, aboutSource } = usePublicSite()
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const showPhoto = !!about.photoUrl && failedUrl !== about.photoUrl
  const usesMonogram = aboutSource === 'fallback'
  const groups = [
    { title: 'Formação', icon: GraduationCap, items: about.education },
    { title: 'Experiência', icon: BriefcaseBusiness, items: about.experience },
    { title: 'Certificações', icon: Award, items: about.certifications },
    { title: 'Idiomas', icon: Languages, items: about.languages },
  ].filter((g) => g.items.length > 0)

  return (
    <section
      id="sobre"
      aria-labelledby="titulo-sobre"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 md:grid-cols-[auto_1fr] md:gap-16 lg:px-8">
        <Reveal className="relative mx-auto w-56 sm:w-72">
          <div className="relative rotate-2 rounded-md bg-card p-3 pb-10 shadow-md ring-1 ring-border">
            {showPhoto ? (
              <img
                src={about.photoUrl ?? undefined}
                alt={`Foto de ${about.displayName}`}
                loading="lazy"
                decoding="async"
                onError={() => setFailedUrl(about.photoUrl)}
                className="aspect-[4/5] w-full rounded-sm bg-card object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label={`Foto de ${about.displayName} (em breve)`}
                className="flex aspect-[4/5] w-full items-center justify-center rounded-sm bg-ocean-soft font-heading text-6xl font-bold text-primary italic"
              >
                {usesMonogram ? (
                  <Monogram size={120} decorative />
                ) : (
                  initials(about.displayName)
                )}
              </div>
            )}
            <Stamp className="absolute -top-4 -right-4" />
            <Postmark className="absolute right-6 bottom-1 w-14 text-terracotta/60" />
          </div>
        </Reveal>
        <div>
          <SectionHeading id="titulo-sobre" eyebrow="Sobre a professora">
            {about.headline}
          </SectionHeading>
          {aboutSource === 'fallback' ? (
            <span className="mb-4 inline-block rounded-full bg-warning-soft px-3 py-0.5 text-xs font-bold text-warning">
              Exemplo — substituir
            </span>
          ) : null}
          {about.paragraphs.length > 0 ? (
            <Reveal className="space-y-4 text-lg text-muted-foreground">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Reveal>
          ) : null}
          <ul className="mt-6 flex flex-wrap gap-2">
            {about.highlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-4 py-1.5 text-sm font-bold text-teal-text"
              >
                <Check className="size-4 text-teal-text" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          {brand.city ? (
            <p className="mt-4 text-sm text-muted-foreground">{brand.city}</p>
          ) : null}
        </div>
      </div>
      {groups.length > 0 ? (
        <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
          <h3 className="mb-6 font-heading text-2xl font-bold text-primary">Currículo</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {groups.map((g) => (
              <Reveal
                key={g.title}
                className="rounded-2xl border-t-4 border-t-gold bg-card p-6 shadow-sm ring-1 ring-border"
              >
                <h4 className="flex items-center gap-2 font-heading text-lg font-bold text-primary">
                  <span className="grid size-9 place-items-center rounded-full bg-ocean-soft text-primary">
                    <g.icon className="size-5" aria-hidden="true" />
                  </span>
                  {g.title}
                </h4>
                <ul className="mt-3 space-y-2 text-muted-foreground">
                  {g.items.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-terracotta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
