import { Link } from 'react-router'

import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col items-center justify-center gap-4 bg-background px-4 py-6 text-center sm:px-6 lg:px-8">
      <Logo variant="horizontal" size={44} />
      <svg
        aria-hidden="true"
        viewBox="0 0 240 24"
        className="h-6 w-60 max-w-full text-teal"
      >
        <path
          d="M2 18 C50 2 90 24 130 12 S200 4 238 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
      </svg>
      <h1 className="font-heading text-3xl font-bold">Página não encontrada</h1>
      <p className="text-muted-foreground">
        O endereço que você acessou não existe ou foi movido.
      </p>
      <Button asChild>
        <Link to="/">Voltar ao início</Link>
      </Button>
    </main>
  )
}
