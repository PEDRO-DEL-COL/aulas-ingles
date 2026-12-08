import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'

import { useWideLayout } from '@/components/app/useAppLayout'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'
import { getStudent, listActivePlans } from '@/features/professora/api'
import { GuardianPayerSection } from '@/features/professora/components/GuardianPayerSection'
import { PortalAccessSection } from '@/features/professora/components/PortalAccessSection'
import { PrivateNotesSection } from '@/features/professora/components/PrivateNotesSection'
import { RecentLessonsSection } from '@/features/professora/components/RecentLessonsSection'
import { SchedulesSection } from '@/features/professora/components/SchedulesSection'
import { StudentForm } from '@/features/professora/components/StudentForm'
import { studentPrefillFromLead } from '@/features/professora/leads'
import { getLead, updateLeadStatus } from '@/features/professora/leadsApi'
import { useTimezone } from '@/features/professora/useTimezone'
import { EmptyState, ErrorState } from '@/features/shared/components/StateViews'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useQuery } from '@/lib/data/useQuery'

const BACK = (
  <Link
    to="/app/professora/alunos"
    className="tap-link gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
  >
    <ArrowLeft aria-hidden="true" className="size-4" />
    Alunos
  </Link>
)

export default function AlunoFicha() {
  const { id } = useParams()
  const navigate = useNavigate()
  const timezone = useTimezone()
  const [params] = useSearchParams()
  const leadId = id ? null : params.get('lead')
  const externo = !id && params.get('externo') === '1'
  useWideLayout()
  useDocumentTitle(id ? 'Ficha do aluno' : externo ? 'Novo aluno externo' : 'Novo aluno')

  const plans = useQuery('prof-planos', listActivePlans)
  const student = useQuery(`prof-aluno:${id ?? 'novo'}`, async () =>
    id ? getStudent(id) : null,
  )

  // Interessado de origem (só em ficha nova). Falha ao buscar não bloqueia o cadastro.
  const lead = useQuery(`prof-lead:${leadId ?? 'nenhum'}`, async () =>
    leadId ? await getLead(leadId).catch(() => null) : null,
  )

  const error = plans.error ?? student.error
  const retry = () => {
    plans.refetch()
    student.refetch()
  }

  return (
    <div className={cn('space-y-4', !id && 'max-w-3xl')}>
      {BACK}
      <h1 className="text-2xl font-bold">
        {id
          ? (student.data?.full_name ?? 'Ficha do aluno')
          : externo
            ? 'Novo aluno externo'
            : 'Novo aluno'}
      </h1>

      {error ? (
        <ErrorState error={error} onRetry={retry} />
      ) : !plans.data || student.data === undefined || lead.data === undefined ? (
        <div role="status" className="space-y-3">
          <span className="sr-only">Carregando…</span>
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
      ) : id && student.data === null ? (
        <EmptyState title="Aluno não encontrado">
          A ficha pode ter sido removida. Volte para a lista de alunos.
        </EmptyState>
      ) : (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <StudentForm
            key={`${student.data?.id ?? 'novo'}:${String(student.data?.portal_access ?? !externo)}`}
            student={student.data}
            plans={plans.data}
            timezone={timezone}
            initialValues={{
              ...(lead.data ? studentPrefillFromLead(lead.data) : {}),
              ...(externo ? { portal_access: false } : {}),
            }}
            notice={
              lead.data
                ? `Dados de ${lead.data.name} preenchidos a partir do pedido de aula experimental. Falta o e-mail da conta Google do aluno: peça pelo WhatsApp e digite abaixo.`
                : undefined
            }
            onSaved={(saved) => {
              if (!id && lead.data && lead.data.status !== 'convertido') {
                // A ficha já existe; se marcar o interessado falhar, não atrapalha.
                void updateLeadStatus(lead.data.id, 'convertido').catch(() => undefined)
              }
              if (!id)
                void navigate(`/app/professora/alunos/${saved.id}`, { replace: true })
              else student.refetch()
            }}
          />
          {student.data ? (
            <div className="space-y-4">
              <Link
                to={`/app/professora/financeiro?aluno=${student.data.id}`}
                className="tap-link text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Lançar cobrança para este aluno
              </Link>
              <PortalAccessSection student={student.data} onChanged={student.refetch} />
              <SchedulesSection studentId={student.data.id} timezone={timezone} />
              <GuardianPayerSection
                studentId={student.data.id}
                defaultPayerId={student.data.default_payer_id}
                onStudentChanged={student.refetch}
              />
              <PrivateNotesSection studentId={student.data.id} timezone={timezone} />
              <RecentLessonsSection studentId={student.data.id} timezone={timezone} />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Depois de cadastrar, você poderá definir horários fixos, responsáveis e
              anotações.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
