import { PageHeader, Section } from '@/shared/ui'
import type { AccountDayRef } from '../domain/movement'
import { AddMovement } from './containers/AddMovement'
import { MovementsList } from './containers/MovementsList'

export interface MovementsScreenProps {
  day: AccountDayRef
  currency: string
}

export function MovementsScreen({ day, currency }: MovementsScreenProps) {
  return (
    <div className="grid gap-6">
      <PageHeader
        title="Movimientos del día"
        subtitle={`Cuenta ${day.accountNumber} · ${day.date}`}
      />
      <Section title="Nuevo movimiento">
        <AddMovement day={day} currency={currency} />
      </Section>
      <Section title="Movimientos">
        <MovementsList day={day} currency={currency} />
      </Section>
    </div>
  )
}
