import { DataTable, type DataTableColumn } from '@/shared/ui'
import type { MovementRow } from '../view-models/movements-list.view-model'

const columns: readonly DataTableColumn<MovementRow>[] = [
  { header: 'Tipo', cell: (row) => row.kind },
  { header: 'Descripción', cell: (row) => row.description },
  { header: 'Monto', cell: (row) => row.amount, align: 'end' },
]

export interface MovementsTableProps {
  rows: readonly MovementRow[]
}

/** Shows rows already formatted as text. */
export function MovementsTable({ rows }: MovementsTableProps) {
  return (
    <DataTable
      label="Movimientos del día"
      columns={columns}
      rows={rows}
      rowKey={(row) => row.key}
    />
  )
}
