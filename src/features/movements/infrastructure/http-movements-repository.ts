import type { HttpClient } from '@/shared/api/http-client'
import type { MovementsRepository } from '../application/ports/movements-repository'
import type { AccountDayRef, Movement, MovementKind, NewMovement } from '../domain/movement'

interface MovementDto {
  kind: MovementKind
  amountInCents: number
  description: string
}

/** The part of `GET /account-days/{accountNumber}/{date}` this feature reads. */
interface AccountDayDto {
  movements: MovementDto[]
}

export function createHttpMovementsRepository(http: HttpClient): MovementsRepository {
  return {
    async list(day) {
      const accountDay = await http.get<AccountDayDto>(dayPath(day))
      return accountDay.movements.map(toMovement)
    },
    async add(day, movement) {
      await http.post(`${dayPath(day)}/movements`, toMovementDto(movement))
    },
  }
}

function dayPath({ accountNumber, date }: AccountDayRef): string {
  return `/account-days/${encodeURIComponent(accountNumber)}/${encodeURIComponent(date)}`
}

function toMovement({ kind, amountInCents, description }: MovementDto): Movement {
  return { kind, amountInCents, description }
}

function toMovementDto({ kind, amountInCents, currency, description }: NewMovement) {
  return { kind, amountInCents, currency, description }
}
