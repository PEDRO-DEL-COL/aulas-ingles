import { useState, type FormEvent } from 'react'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/field'
import { Dialog } from '@/components/ui/dialog'
import type { StudentRecord } from '@/features/aluno/lessons'

import { setPortalAccess } from '../api'
import { isValidEmail } from '../validation'
import { ConfirmDialog } from './ConfirmDialog'
import { FormField } from './FormField'

/** Ficha: dar ou remover o acesso ao portal (aluno externo <-> aluno do portal). */
export function PortalAccessSection({
  student,
  onChanged,
}: {
  student: StudentRecord
  onChanged: () => void
}) {
  const [granting, setGranting] = useState(false)
  const [removing, setRemoving] = useState(false)
  const [email, setEmail] = useState(student.email ?? '')
  const [error, setError] = useState<string | undefined>()
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<string | null>(null)

  async function grant(e: FormEvent) {
    e.preventDefault()
    if (email.trim() === '' || !isValidEmail(email)) {
      setError('Informe o e-mail da conta Google do aluno. Exemplo: nome@gmail.com.')
      return
    }
    setError(undefined)
    setBusy(true)
    setFailure(null)
    try {
      await setPortalAccess(student.id, { email })
      setGranting(false)
      onChanged()
    } catch (err) {
      setFailure(err instanceof Error ? err.message : 'Não foi possível salvar.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card>
      <CardTitle>Acesso ao portal</CardTitle>
      {student.portal_access ? (
        <>
          <p className="text-sm text-muted-foreground">
            Este aluno entra no portal com a conta Google do e-mail cadastrado. Ao remover
            o acesso, ele vira aluno externo: continua na sua agenda, aulas, anotações e
            financeiro, e nenhum dado é apagado.
          </p>
          <Button variant="outline" onClick={() => setRemoving(true)}>
            Remover acesso ao portal
          </Button>
        </>
      ) : (
        <>
          <p className="text-sm">
            <Badge tone="muted">Externo</Badge>
          </p>
          <p className="text-sm text-muted-foreground">
            Aluno externo: não entra no site. Você cuida de tudo por aqui. Se ele quiser
            acompanhar pelo portal, dê o acesso.
          </p>
          <Button onClick={() => setGranting(true)}>Dar acesso ao portal</Button>
        </>
      )}

      {granting ? (
        <Dialog
          open
          onClose={() => setGranting(false)}
          title="Dar acesso ao portal"
          dismissible={!busy}
        >
          <form onSubmit={(e) => void grant(e)} noValidate className="space-y-3">
            <p className="text-sm">
              O aluno passará a entrar no portal com o <strong>Google</strong>, usando o
              e-mail abaixo. Precisa ser o e-mail de uma conta Google dele.
            </p>
            <FormField label="E-mail da conta Google" error={error}>
              {(p) => (
                <Input
                  {...p}
                  type="email"
                  inputMode="email"
                  autoComplete="off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              )}
            </FormField>
            {failure ? (
              <Alert variant="destructive">
                <AlertDescription>{failure}</AlertDescription>
              </Alert>
            ) : null}
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={() => setGranting(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={busy}>
                {busy ? 'Salvando…' : 'Dar acesso'}
              </Button>
            </div>
          </form>
        </Dialog>
      ) : null}

      {removing ? (
        <ConfirmDialog
          title="Remover acesso ao portal?"
          description="O aluno deixa de conseguir entrar no portal e vira aluno externo. A ficha, as aulas, as anotações e o financeiro continuam como estão."
          confirmLabel="Remover acesso"
          onClose={() => setRemoving(false)}
          onConfirm={async () => {
            await setPortalAccess(student.id, false)
            onChanged()
          }}
        />
      ) : null}
    </Card>
  )
}
