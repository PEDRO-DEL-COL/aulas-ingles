import { MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

import { usePublicSite } from './usePublicSite'

/** Áreas em que o botão flutuante atrapalharia (hero com o CTA, CTAs e rodapé). */
const SELECTORS = ['#hero', '#aula-experimental', '#cta-final', 'footer']

export function WhatsAppFloat() {
  const link = usePublicSite().whatsappLink
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target)
        else visible.delete(e.target)
      }
      setHidden(visible.size > 0)
    })
    for (const s of SELECTORS) {
      const el = document.querySelector(s)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  if (!link) return null
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp (abre em nova aba)"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-background transition-[opacity,transform] outline-none hover:scale-105 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:scale-100 md:hidden ${
        hidden ? 'pointer-events-none translate-y-4 opacity-0' : ''
      }`}
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  )
}
