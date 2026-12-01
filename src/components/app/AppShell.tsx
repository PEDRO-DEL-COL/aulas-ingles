import { User } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router'

import { AppLayoutContext } from '@/components/app/AppLayoutContext'
import { ViewAsBanner } from '@/components/app/ViewAsBanner'
import { ViewAsSwitcher } from '@/components/app/ViewAsSwitcher'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/brand/Logo'
import { useAuth } from '@/lib/auth/useAuth'
import { useViewAs } from '@/lib/auth/useViewAs'
import { cn } from '@/lib/utils'

/**
 * Layout da área logada. `nav` recebe a navegação (links) de cada área;
 * no celular fica fixa embaixo, a partir de md (ou em paisagem baixa) vira barra
 * horizontal sob o cabeçalho. Largura padrão max-w-6xl; páginas largas chamam
 * `useWideLayout()` (max-w-7xl).
 */
export function AppShell({ children, nav }: { children: ReactNode; nav?: ReactNode }) {
  const { profile, user, signOut } = useAuth()
  const { role } = useViewAs()
  const name = profile?.full_name || user?.email || ''
  const [wide, setWide] = useState(false)
  const [previewName, setPreviewName] = useState<string | null>(null)
  const layout = useMemo(() => ({ setWide, setPreviewName }), [])
  const width = wide ? 'max-w-7xl' : 'max-w-6xl'
  const profilePath = role === 'aluno' ? '/app/aluno/perfil' : '/app/professora/perfil'

  return (
    <AppLayoutContext.Provider value={layout}>
      <div className="flex min-h-svh flex-col bg-background text-foreground">
        <header className="border-b bg-card">
          <div
            className={cn(
              'mx-auto flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 short:py-1.5',
              width,
            )}
          >
            <Link
              to="/"
              className="mr-auto shrink-0 md:mr-0"
              aria-label="Teacher Maju — página inicial"
            >
              <Logo variant="horizontal" size={36} decorative />
            </Link>
            <ViewAsSwitcher className="order-3 w-full md:order-2 md:ml-auto md:w-58" />
            <div className="order-2 flex min-w-0 items-center gap-2 md:order-3">
              <span className="hidden max-w-[16rem] truncate text-sm text-muted-foreground sm:inline">
                {name}
              </span>
              <Button asChild variant="outline" size="icon">
                <Link to={profilePath} aria-label="Meu perfil">
                  <User aria-hidden={true} />
                </Link>
              </Button>
              <Button variant="outline" size="sm" onClick={() => void signOut()}>
                Sair
              </Button>
            </div>
          </div>
          {nav ? (
            <nav
              aria-label="Principal"
              className={cn(
                'mx-auto hidden px-4 pb-2 md:block short:block short:pb-1',
                width,
              )}
            >
              {nav}
            </nav>
          ) : null}
        </header>
        <ViewAsBanner widthClass={width} studentName={previewName} />
        <main
          className={cn(
            'mx-auto w-full flex-1 p-4 md:pb-6 short:pb-4',
            nav && 'pb-[calc(4.75rem+env(safe-area-inset-bottom))]',
            width,
          )}
        >
          {children}
        </main>
        {nav ? (
          <nav
            aria-label="Principal"
            className="fixed inset-x-0 bottom-0 border-t bg-card px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden short:hidden"
          >
            {nav}
          </nav>
        ) : null}
      </div>
    </AppLayoutContext.Provider>
  )
}
