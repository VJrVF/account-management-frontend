import { Alert, EmptyState, Loading } from '@/shared/ui'
import type { AccountDayRef } from '../../domain/movement'
import { MovementsTable } from '../components/MovementsTable'
import { useMovements } from '../hooks/use-movements'

export interface MovementsListProps {
  day: AccountDayRef
  currency: string
}

/** Chooses what to show for each state of the list. */
export function MovementsList({ day, currency }: MovementsListProps) {
  const list = useMovements(day, currency)

  switch (list.status) {
    case 'loading':
      return <Loading label="Cargando movimientos…" />
    case 'error':
      return <Alert tone="error" title={list.error.message} details={list.error.details} />
    case 'empty':
      return (
        <EmptyState
          title="Este día todavía no tiene movimientos."
          description="Los que agregues aparecerán aquí."
        />
      )
    case 'ready':
      return <MovementsTable rows={list.rows} />
  }
}
