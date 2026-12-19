import type { Movement } from '../../domain/movement'
import { formatMoney } from '../formatters/money'
import { formatMovementKind } from '../formatters/movement-kind'
import { type ErrorView, toErrorView } from './error-view'

/** A table row, already formatted as text. */
export interface MovementRow {
  key: string
  kind: string
  description: string
  amount: string
}

/** The list is in exactly one of these states. */
export type MovementsListView =
  | { status: 'loading' }
  | { status: 'error'; error: ErrorView }
  | { status: 'empty' }
  | { status: 'ready'; rows: MovementRow[] }

/** What this view reads from a query; the result of `useQuery` fits it. */
export interface MovementsQuery {
  status: 'pending' | 'error' | 'success'
  data?: Movement[]
  error?: unknown
}

export function toMovementsListView(query: MovementsQuery, currency: string): MovementsListView {
  if (query.status === 'pending') return { status: 'loading' }
  if (query.status === 'error') return { status: 'error', error: toErrorView(query.error) }

  const movements = query.data ?? []
  if (movements.length === 0) return { status: 'empty' }

  return {
    status: 'ready',
    rows: movements.map((movement, index) => ({
      // Movements have no id and are only appended, so the position identifies them.
      key: String(index),
      kind: formatMovementKind(movement.kind),
      description: movement.description,
      amount: formatMoney(movement.amountInCents, currency),
    })),
  }
}
