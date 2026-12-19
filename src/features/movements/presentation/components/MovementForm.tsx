import type { FormEvent } from 'react'
import { Alert, Button, ChoiceField, TextField } from '@/shared/ui'
import type { MovementKind } from '../../domain/movement'
import { MOVEMENT_KIND_OPTIONS } from '../formatters/movement-kind'
import type {
  MovementFormErrors,
  MovementFormValues,
} from '../view-models/movement-form.view-model'
import type { SubmitView } from '../view-models/submit-view'

export interface MovementFormProps {
  values: MovementFormValues
  errors: MovementFormErrors
  submit: SubmitView
  onKindChange: (kind: MovementKind) => void
  onAmountChange: (amount: string) => void
  onDescriptionChange: (description: string) => void
  onSubmit: () => void
}

/** Stateless: shows the form and reports what the user does. */
export function MovementForm({
  values,
  errors,
  submit,
  onKindChange,
  onAmountChange,
  onDescriptionChange,
  onSubmit,
}: MovementFormProps) {
  const submitting = submit.status === 'submitting'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <ChoiceField
        label="Tipo"
        options={MOVEMENT_KIND_OPTIONS}
        value={values.kind}
        onChange={onKindChange}
        disabled={submitting}
      />
      <TextField
        label="Monto en soles"
        inputMode="decimal"
        placeholder="250.50"
        value={values.amount}
        onChange={onAmountChange}
        error={errors.amount}
        disabled={submitting}
      />
      <TextField
        label="Descripción"
        value={values.description}
        onChange={onDescriptionChange}
        error={errors.description}
        disabled={submitting}
      />
      {submit.status === 'error' && (
        <Alert tone="error" title={submit.error.message} details={submit.error.details} />
      )}
      <div>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Agregando…' : 'Agregar movimiento'}
        </Button>
      </div>
    </form>
  )
}
