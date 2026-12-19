import { describe, expect, it } from 'vitest'
import { ApiError } from '@/shared/api/api-error'
import { toMovementsListView } from '@/features/movements/presentation/view-models/movements-list.view-model'

describe('toMovementsListView', () => {
  it('is loading while the movements are being read', () => {
    expect(toMovementsListView({ status: 'pending' }, 'PEN')).toEqual({ status: 'loading' })
  })

  it('shows the message and the details of an error of the api', () => {
    const error = new ApiError('DAY_NOT_FOUND', 'El día de la cuenta no existe.', [
      'La cuenta 104020010 no tiene el día 2026-11-16.',
    ])

    expect(toMovementsListView({ status: 'error', error }, 'PEN')).toEqual({
      status: 'error',
      error: {
        message: 'El día de la cuenta no existe.',
        details: ['La cuenta 104020010 no tiene el día 2026-11-16.'],
      },
    })
  })

  it('shows a generic message for an error that does not come from the api', () => {
    const error = new TypeError("Cannot read properties of undefined (reading 'map')")

    expect(toMovementsListView({ status: 'error', error }, 'PEN')).toEqual({
      status: 'error',
      error: { message: 'Ocurrió un error inesperado.', details: [] },
    })
  })

  it('is empty when the day has no movements', () => {
    expect(toMovementsListView({ status: 'success', data: [] }, 'PEN')).toEqual({ status: 'empty' })
  })

  it('shows each movement with the name of its kind and its amount in soles', () => {
    const view = toMovementsListView(
      {
        status: 'success',
        data: [
          { kind: 'CREDIT', amountInCents: 25000, description: 'Cobranza' },
          { kind: 'DEBIT', amountInCents: 10000, description: 'Pago a proveedor' },
        ],
      },
      'PEN',
    )

    expect(view).toEqual({
      status: 'ready',
      rows: [
        { key: '0', kind: 'Abono', description: 'Cobranza', amount: 'S/\u00a0250.00' },
        { key: '1', kind: 'Cargo', description: 'Pago a proveedor', amount: 'S/\u00a0100.00' },
      ],
    })
  })
})
