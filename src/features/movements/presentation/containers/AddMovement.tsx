import type { AccountDayRef } from '../../domain/movement'
import { MovementForm } from '../components/MovementForm'
import { useMovementForm } from '../hooks/use-movement-form'

export interface AddMovementProps {
  day: AccountDayRef
  currency: string
}

/** Holds the form to add a movement and sends it. */
export function AddMovement({ day, currency }: AddMovementProps) {
  const form = useMovementForm(day, currency)
  return <MovementForm {...form} />
}
