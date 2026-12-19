import type { MovementKind } from '../../domain/movement'

/** The amount stays as text until the form is sent. */
export interface MovementFormValues {
  kind: MovementKind
  amount: string
  description: string
}

export type MovementFormErrors = Partial<Record<keyof MovementFormValues, string>>

export interface MovementFormState {
  values: MovementFormValues
  errors: MovementFormErrors
}

export type MovementFormAction =
  | {
      [Field in keyof MovementFormValues]: {
        type: 'changed'
        field: Field
        value: MovementFormValues[Field]
      }
    }[keyof MovementFormValues]
  | { type: 'rejected'; errors: MovementFormErrors }
  | { type: 'reset' }

export const initialMovementFormState: MovementFormState = {
  values: { kind: 'CREDIT', amount: '', description: '' },
  errors: {},
}

/** A pure reducer, so React only holds the state with `useReducer`. */
export function movementFormReducer(
  state: MovementFormState,
  action: MovementFormAction,
): MovementFormState {
  switch (action.type) {
    case 'changed':
      // Editing a field clears its error.
      return {
        values: { ...state.values, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: undefined },
      }
    case 'rejected':
      return { ...state, errors: action.errors }
    case 'reset':
      return initialMovementFormState
  }
}
