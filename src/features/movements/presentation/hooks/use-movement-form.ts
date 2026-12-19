import { useReducer } from 'react'
import type { AccountDayRef, MovementKind } from '../../domain/movement'
import { validateMovementForm } from '../view-models/movement-form.validation'
import {
  initialMovementFormState,
  movementFormReducer,
} from '../view-models/movement-form.view-model'
import { toSubmitView } from '../view-models/submit-view'
import { useAddMovement } from './use-add-movement'

/** React holds the form state; the view-model decides what it means. */
export function useMovementForm(day: AccountDayRef, currency: string) {
  const [{ values, errors }, dispatch] = useReducer(movementFormReducer, initialMovementFormState)
  const mutation = useAddMovement(day)

  const onSubmit = () => {
    const result = validateMovementForm(values, currency)
    if (!result.ok) {
      dispatch({ type: 'rejected', errors: result.errors })
      return
    }
    mutation.mutate(result.movement, { onSuccess: () => dispatch({ type: 'reset' }) })
  }

  return {
    values,
    errors,
    submit: toSubmitView(mutation),
    onKindChange: (kind: MovementKind) => dispatch({ type: 'changed', field: 'kind', value: kind }),
    onAmountChange: (amount: string) =>
      dispatch({ type: 'changed', field: 'amount', value: amount }),
    onDescriptionChange: (description: string) =>
      dispatch({ type: 'changed', field: 'description', value: description }),
    onSubmit,
  }
}
