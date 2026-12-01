import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth/useAuth'

export function LoadingScreen({ label = 'Carregando…' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-svh items-center justify-center bg-background p-6 text-muted-foreground"
    >
      {label}
    </div>
  )
}

/** Rota pontilhada discreta ao fundo (detalhe de viagem). */
function TravelRoute() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 200"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-teal opacity-30"
    >
      <path
        d="M-10 170 C80 60 160 190 240 110 S360 40 410 70"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="2 8"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/** Cartão centralizado usado pelas telas de login, aviso e erro. */
export function AuthScreen({
  title,
  children,
  footer,
}: {
  title: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background p-4">
      <TravelRoute />
      <div className="relative w-full max-w-md rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <Logo variant="horizontal" size={44} className="mb-5" />
        <h1 className="font-heading text-2xl font-bold">{title}</h1>
        <div className="mt-3 space-y-4 text-sm leading-relaxed">{children}</div>
        {footer ? <div className="mt-6 border-t pt-4 text-sm">{footer}</div> : null}
      </div>
    </main>
  )
}

export function UnconfiguredNotice() {
  return (
    <AuthScreen
      title="Login ainda não configurado"
      footer={
        <Link to="/" className="tap-link text-primary underline underline-offset-4">
          Voltar ao site
        </Link>
      }
    >
      <p className="text-muted-foreground">
        Login ainda não configurado neste ambiente. A área restrita fica disponível depois
        que o Supabase for conectado.
      </p>
      {import.meta.env.DEV ? (
        <p className="rounded-md bg-muted p-3 text-muted-foreground">
          Em desenvolvimento: defina <code>VITE_SUPABASE_URL</code> e{' '}
          <code>VITE_SUPABASE_ANON_KEY</code> no arquivo <code>.env</code> (veja{' '}
          <code>.env.example</code>) e reinicie o servidor.
        </p>
      ) : null}
    </AuthScreen>
  )
}

export function ProfileErrorScreen() {
  const { refreshProfile, signOut, profileError } = useAuth()
  return (
    <AuthScreen title="Algo deu errado">
      <p role="alert" className="text-muted-foreground">
        {profileError ?? 'Não foi possível carregar o seu perfil.'}
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button onClick={() => void refreshProfile()}>Tentar de novo</Button>
        <Button variant="outline" onClick={() => void signOut()}>
          Sair
        </Button>
      </div>
    </AuthScreen>
  )
}
