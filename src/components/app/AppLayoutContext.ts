import { createContext } from 'react'

export type AppLayoutValue = {
  /** Liga/desliga o modo largo (max-w-7xl) do AppShell. Use via `useWideLayout()`. */
  setWide: (wide: boolean) => void
  /** Nome do aluno pré-visualizado, mostrado no banner único. Use via `usePreviewStudentName()`. */
  setPreviewName: (name: string | null) => void
}

export const AppLayoutContext = createContext<AppLayoutValue>({
  setWide: () => {},
  setPreviewName: () => {},
})
