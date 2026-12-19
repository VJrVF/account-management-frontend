import type { AccountDayRef, NewMovement } from '../../domain/movement'
import type { MovementsRepository } from '../ports/movements-repository'

export type AddMovementUseCase = (day: AccountDayRef, movement: NewMovement) => Promise<void>

export function makeAddMovement(repository: MovementsRepository): AddMovementUseCase {
  return (day, movement) => repository.add(day, movement)
}
