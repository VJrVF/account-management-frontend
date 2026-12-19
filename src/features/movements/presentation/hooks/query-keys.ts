import type { AccountDayRef } from '../../domain/movement'

/** The cache key of a day's movements; adding a movement invalidates it. */
export function movementsQueryKey({ accountNumber, date }: AccountDayRef) {
  return ['movements', accountNumber, date] as const
}
