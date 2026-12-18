import type { ReactNode } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './shadcn/table'

export interface DataTableColumn<T> {
  header: string
  cell: (row: T) => ReactNode
  align?: 'start' | 'end'
}

export interface DataTableProps<T> {
  label: string
  columns: readonly DataTableColumn<T>[]
  rows: readonly T[]
  rowKey: (row: T, index: number) => string
}

const alignments = { start: 'text-start', end: 'text-end' } as const

export function DataTable<T>({ label, columns, rows, rowKey }: DataTableProps<T>) {
  return (
    <Table aria-label={label}>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column.header} className={alignments[column.align ?? 'start']}>
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, index) => (
          <TableRow key={rowKey(row, index)}>
            {columns.map((column) => (
              <TableCell key={column.header} className={alignments[column.align ?? 'start']}>
                {column.cell(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
