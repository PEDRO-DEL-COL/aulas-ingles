import { Link } from 'react-router'

import { Logo } from '@/components/brand/Logo'
import { brand } from '@/config/brand'

import { usePublicSite } from './usePublicSite'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const linkClass = 'tap-link underline underline-offset-4'

export function SiteFooter() {
  const { social } = brand
  const { whatsappLink } = usePublicSite()
  return (
    <footer className="bg-muted">
      <div className="airmail-stripe h-1.5" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-10 pb-28 sm:px-6 md:flex-row md:items-start md:justify-between md:pb-10">
        <div>
          <Logo size={44} />
          <p className="mt-1 font-script text-2xl text-terracotta-text">
            {brand.tagline}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {brand.teacherName}. Todos os direitos
            reservados.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <li>
              <Link className={linkClass} to="/privacidade#privacidade">
                Privacidade
              </Link>
            </li>
            <li>
              <Link className={linkClass} to="/privacidade#termos">
                Termos de uso
              </Link>
            </li>
            <li>
              <Link className={linkClass} to="/login">
                Entrar
              </Link>
            </li>
            {whatsappLink ? (
              <li>
                <a className={linkClass} href={whatsappLink} {...ext}>
                  WhatsApp
                </a>
              </li>
            ) : null}
            {social.instagram ? (
              <li>
                <a className={linkClass} href={social.instagram} {...ext}>
                  Instagram
                </a>
              </li>
            ) : null}
            {social.youtube ? (
              <li>
                <a className={linkClass} href={social.youtube} {...ext}>
                  YouTube
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
