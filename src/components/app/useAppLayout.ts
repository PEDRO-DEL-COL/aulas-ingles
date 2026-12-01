import { useContext, useLayoutEffect } from 'react'

import { AppLayoutContext } from '@/components/app/AppLayoutContext'

/**
 * Chame no topo de uma página para usar o layout largo (max-w-7xl) no AppShell
 * (cabeçalho, navegação e conteúdo). Volta ao padrão (max-w-6xl) ao sair da página.
 */
export function useWideLayout(): void {
  const { setWide } = useContext(AppLayoutContext)
  useLayoutEffect(() => {
    setWide(true)
    return () => setWide(false)
  }, [setWide])
}

/** Informa ao banner de pré-visualização o nome do aluno visto (usado pelo AlunoProvider). */
export function usePreviewStudentName(name: string | null): void {
  const { setPreviewName } = useContext(AppLayoutContext)
  useLayoutEffect(() => {
    setPreviewName(name)
    return () => setPreviewName(null)
  }, [name, setPreviewName])
}
