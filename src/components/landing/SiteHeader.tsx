import { Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'

import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'

import { usePublicSite } from './usePublicSite'
import { WhatsAppCta } from './WhatsAppCta'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#planos', label: 'Planos' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#faq', label: 'Dúvidas' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const hasWhatsApp = usePublicSite().whatsappLink !== null

  useEffect(() => {
    if (!open) return
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    // Fecha ao ampliar a tela até o breakpoint do menu desktop.
    const mq = window.matchMedia('(min-width: 1024px)')
    function onChange() {
      if (mq.matches) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onChange)
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
    }
  }, [open])

  const close = () => setOpen(false)
  const itemClass =
    'flex min-h-11 items-center rounded-lg px-3 text-base font-semibold hover:bg-ocean-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-ring'

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center rounded-md">
          <Logo size={40} className="h-10 w-auto sm:h-11 lg:h-12" />
        </Link>
        <nav
          aria-label="Seções da página"
          className="hidden items-center gap-6 text-sm font-semibold lg:flex"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Button
            asChild
            variant="ghost"
            className="h-11 shrink-0 rounded-full px-3 font-bold sm:px-4 lg:h-10"
          >
            <Link to="/login">Entrar</Link>
          </Button>
          <WhatsAppCta size="sm" className="hidden h-10 px-4 text-sm lg:inline-flex">
            Fale comigo
          </WhatsAppCta>
          <Button
            ref={buttonRef}
            type="button"
            variant="outline"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="h-11 shrink-0 rounded-full px-3 font-bold sm:px-4 lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            Menu
          </Button>
        </div>
      </div>
      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="border-t border-border/70 bg-background lg:hidden"
      >
        <nav
          aria-label="Seções da página (menu)"
          className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close} className={itemClass}>
              {l.label}
            </a>
          ))}
          {hasWhatsApp ? (
            <WhatsAppCta className="mt-2 min-h-11 w-full" size="lg">
              Fale comigo
            </WhatsAppCta>
          ) : null}
        </nav>
      </div>
    </header>
  )
}
