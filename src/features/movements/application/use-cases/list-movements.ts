import type { AccountDayRef, Movement } from '../../domain/movement'
import type { MovementsRepository } from '../ports/movements-repository'

export type ListMovementsUseCase = (day: AccountDayRef) => Promise<Movement[]>

export function makeListMovements(repository: MovementsRepository): ListMovementsUseCase {
  return (day) => repository.list(day)
}
