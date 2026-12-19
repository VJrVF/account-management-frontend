/** A credit adds money to the account; a debit takes it out. */
export const MOVEMENT_KINDS = ['CREDIT', 'DEBIT'] as const

export type MovementKind = (typeof MOVEMENT_KINDS)[number]

/** Money is always whole cents. */
export interface Movement {
  kind: MovementKind
  amountInCents: number
  description: string
}

/** To add a movement, the API also needs its currency. */
export interface NewMovement extends Movement {
  currency: string
}

/** `date` is `YYYY-MM-DD`. */
export interface AccountDayRef {
  accountNumber: string
  date: string
}
