import type { NewMovement } from '../../domain/movement'
import { parseMoney } from '../formatters/money'
import type { MovementFormErrors, MovementFormValues } from './movement-form.view-model'

const DESCRIPTION_MAX_LENGTH = 200

export type MovementFormValidation =
  { ok: true; movement: NewMovement } | { ok: false; errors: MovementFormErrors }

/** Only catches what the API would reject as malformed; the business rules stay in the API. */
export function validateMovementForm(
  values: MovementFormValues,
  currency: string,
): MovementFormValidation {
  const amountInCents = parseMoney(values.amount)
  const description = values.description.trim()
  const errors: MovementFormErrors = {}

  if (amountInCents === null) errors.amount = 'Escribe el monto en soles, por ejemplo 250.50.'
  else if (amountInCents === 0) errors.amount = 'El monto debe ser mayor que cero.'

  if (description === '') errors.description = 'Escribe una descripción.'
  else if (description.length > DESCRIPTION_MAX_LENGTH)
    errors.description = `La descripción admite hasta ${DESCRIPTION_MAX_LENGTH} caracteres.`

  if (amountInCents === null || errors.amount !== undefined || errors.description !== undefined) {
    return { ok: false, errors }
  }
  return { ok: true, movement: { kind: values.kind, amountInCents, currency, description } }
}
