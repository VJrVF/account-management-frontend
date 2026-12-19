import { MOVEMENT_KINDS, type MovementKind } from '../../domain/movement'

const LABELS: Record<MovementKind, string> = { CREDIT: 'Abono', DEBIT: 'Cargo' }

export function formatMovementKind(kind: MovementKind): string {
  return LABELS[kind]
}

/** The options of the kind picker. */
export const MOVEMENT_KIND_OPTIONS = MOVEMENT_KINDS.map((kind) => ({
  value: kind,
  label: formatMovementKind(kind),
}))
