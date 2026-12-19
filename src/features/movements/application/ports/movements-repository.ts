import type { AccountDayRef, Movement, NewMovement } from '../../domain/movement'

/** What the feature needs from wherever the movements are kept. */
export interface MovementsRepository {
  list(day: AccountDayRef): Promise<Movement[]>
  add(day: AccountDayRef, movement: NewMovement): Promise<void>
}
