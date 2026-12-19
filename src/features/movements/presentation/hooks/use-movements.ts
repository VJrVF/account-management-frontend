import { useQuery } from '@tanstack/react-query'
import { listMovements } from '../../dependencies'
import type { AccountDayRef } from '../../domain/movement'
import {
  type MovementsListView,
  toMovementsListView,
} from '../view-models/movements-list.view-model'
import { movementsQueryKey } from './query-keys'

/** The movements of the day, as the state the list shows. */
export function useMovements(day: AccountDayRef, currency: string): MovementsListView {
  const query = useQuery({ queryKey: movementsQueryKey(day), queryFn: () => listMovements(day) })
  return toMovementsListView(query, currency)
}
