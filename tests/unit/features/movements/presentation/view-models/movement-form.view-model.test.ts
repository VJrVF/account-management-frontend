import { describe, expect, it } from 'vitest'
import {
  initialMovementFormState,
  movementFormReducer,
} from '@/features/movements/presentation/view-models/movement-form.view-model'

describe('movementFormReducer', () => {
  it('keeps what the user types and removes the error of the field being corrected', () => {
    const rejected = movementFormReducer(initialMovementFormState, {
      type: 'rejected',
      errors: {
        amount: 'El monto debe ser mayor que cero.',
        description: 'Escribe una descripción.',
      },
    })

    const state = movementFormReducer(rejected, {
      type: 'changed',
      field: 'amount',
      value: '250.50',
    })

    expect(state.values).toEqual({ kind: 'CREDIT', amount: '250.50', description: '' })
    expect(state.errors).toEqual({ description: 'Escribe una descripción.' })
  })

  it('goes back to an empty form after a reset', () => {
    const changed = movementFormReducer(initialMovementFormState, {
      type: 'changed',
      field: 'kind',
      value: 'DEBIT',
    })

    expect(movementFormReducer(changed, { type: 'reset' })).toEqual(initialMovementFormState)
  })
})
