import { Eye } from 'lucide-react'
import { useNavigate } from 'react-router'

import { useViewAs } from '@/lib/auth/useViewAs'
import { viewAsLabel } from '@/lib/auth/viewAs'
import { cn } from '@/lib/utils'

const actionClass =
  'tap-link shrink-0 rounded px-1 font-semibold underline underline-offset-2 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:min-h-0 short:min-h-0'

/**
 * Faixa única enquanto o admin está vendo o app como outro papel (inclui o nome
 * do aluno pré-visualizado, quando houver). Uma ou duas linhas no celular.
 */
export function ViewAsBanner({
  widthClass = 'max-w-6xl',
  studentName = null,
}: {
  widthClass?: string
  studentName?: string | null
}) {
  const { previewing, viewAs, setViewAs, setPreviewStudentId } = useViewAs()
  const navigate = useNavigate()
  if (!previewing) return null

  return (
    <div role="status" className="border-b bg-lavender text-xs text-primary">
      <div
        className={cn(
          'mx-auto flex flex-wrap items-center justify-between gap-x-3 px-4 py-0.5 short:py-0',
          widthClass,
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5 py-1">
          <Eye aria-hidden={true} className="size-3.5 shrink-0" />
          <span>
            Visualizando como {viewAsLabel(viewAs)}
            {studentName ? (
              <>
                : <strong>{studentName}</strong>
              </>
            ) : null}{' '}
            · só prévia
          </span>
        </span>
        <span className="flex items-center gap-2">
          {studentName ? (
            <button
              type="button"
              onClick={() => setPreviewStudentId(null)}
              className={actionClass}
            >
              Trocar aluno
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setViewAs('admin')
              void navigate('/app/admin')
            }}
            className={actionClass}
          >
            Voltar para Admin
          </button>
        </span>
      </div>
    </div>
  )
}
