// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/shared/api/api-error'
import type { AccountDayRef, Movement, NewMovement } from '@/features/movements/domain/movement'
import { MovementsScreen } from '@/features/movements/presentation/MovementsScreen'

// An in-memory repository in place of the HTTP one.
const repository = vi.hoisted(() => {
  const movements: Movement[] = []
  return {
    movements,
    list: vi.fn(async (_day: AccountDayRef) => [...movements]),
    add: vi.fn(async (_day: AccountDayRef, { kind, amountInCents, description }: NewMovement) => {
      movements.push({ kind, amountInCents, description })
    }),
  }
})

vi.mock('@/features/movements/dependencies', async () => {
  const { makeListMovements } =
    await import('@/features/movements/application/use-cases/list-movements')
  const { makeAddMovement } =
    await import('@/features/movements/application/use-cases/add-movement')
  return { listMovements: makeListMovements(repository), addMovement: makeAddMovement(repository) }
})

const day = { accountNumber: '104020010', date: '2026-11-16' }

function renderScreen() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={queryClient}>
      <MovementsScreen day={day} currency="PEN" />
    </QueryClientProvider>,
  )
}

/** The text of each cell, row by row, without the header. */
function rowsOf(table: HTMLElement) {
  return within(table)
    .getAllByRole('row')
    .slice(1)
    .map((row) =>
      within(row)
        .getAllByRole('cell')
        .map((cell) => cell.textContent),
    )
}

async function fillForm(
  user: ReturnType<typeof userEvent.setup>,
  amount: string,
  description: string,
) {
  await user.type(screen.getByLabelText('Monto en soles'), amount)
  await user.type(screen.getByLabelText('Descripción'), description)
  await user.click(screen.getByRole('button', { name: 'Agregar movimiento' }))
}

describe('MovementsScreen', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    repository.movements.length = 0
  })

  describe('the list', () => {
    it('shows that the movements are loading, and then the movements of the day', async () => {
      repository.movements.push({ kind: 'CREDIT', amountInCents: 25000, description: 'Cobranza' })
      renderScreen()

      expect(screen.getByRole('status')).toHaveTextContent('Cargando movimientos…')
      const table = await screen.findByRole('table', { name: 'Movimientos del día' })
      expect(rowsOf(table)).toEqual([['Abono', 'Cobranza', 'S/\u00a0250.00']])
    })

    it('tells when the day has no movements yet', async () => {
      renderScreen()

      expect(await screen.findByText('Este día todavía no tiene movimientos.')).toBeInTheDocument()
      expect(screen.queryByRole('table')).not.toBeInTheDocument()
    })

    it('shows the message and the details of the api when the movements cannot be read', async () => {
      repository.list.mockRejectedValueOnce(
        new ApiError('DAY_NOT_FOUND', 'El día de la cuenta no existe.', [
          'La cuenta 104020010 no tiene el día 2026-11-16.',
        ]),
      )
      renderScreen()

      const alert = await screen.findByRole('alert')
      expect(alert).toHaveTextContent('El día de la cuenta no existe.')
      expect(alert).toHaveTextContent('La cuenta 104020010 no tiene el día 2026-11-16.')
    })
  })

  describe('the form', () => {
    it('sends the movement in cents, shows it in the list and empties the form', async () => {
      const user = userEvent.setup()
      renderScreen()
      await screen.findByText('Este día todavía no tiene movimientos.')

      await user.click(screen.getByRole('radio', { name: 'Cargo' }))
      await fillForm(user, '100.50', 'Pago a proveedor')

      const table = await screen.findByRole('table', { name: 'Movimientos del día' })
      expect(rowsOf(table)).toEqual([['Cargo', 'Pago a proveedor', 'S/\u00a0100.50']])
      expect(repository.add).toHaveBeenCalledWith(day, {
        kind: 'DEBIT',
        amountInCents: 10050,
        currency: 'PEN',
        description: 'Pago a proveedor',
      })
      await waitFor(() => expect(screen.getByLabelText('Monto en soles')).toHaveValue(''))
      expect(screen.getByLabelText('Descripción')).toHaveValue('')
      expect(screen.getByRole('radio', { name: 'Abono' })).toBeChecked()
    })

    it('cannot be used while the movement is being sent', async () => {
      repository.add.mockReturnValueOnce(new Promise<void>(() => {}))
      const user = userEvent.setup()
      renderScreen()
      await screen.findByText('Este día todavía no tiene movimientos.')

      await fillForm(user, '250', 'Cobranza')

      expect(await screen.findByRole('button', { name: 'Agregando…' })).toBeDisabled()
      expect(screen.getByLabelText('Monto en soles')).toBeDisabled()
      expect(screen.getByLabelText('Descripción')).toBeDisabled()
    })

    it('shows the message of the api when it rejects the movement, and keeps what the user typed', async () => {
      repository.add.mockRejectedValueOnce(
        new ApiError('DAY_CLOSED', 'El día ya está cerrado: no admite cambios.'),
      )
      const user = userEvent.setup()
      renderScreen()
      await screen.findByText('Este día todavía no tiene movimientos.')

      await fillForm(user, '250', 'Cobranza')

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'El día ya está cerrado: no admite cambios.',
      )
      expect(screen.getByLabelText('Monto en soles')).toHaveValue('250')
      expect(screen.getByRole('button', { name: 'Agregar movimiento' })).toBeEnabled()
    })

    it('shows the error of each field next to it and does not send the movement', async () => {
      const user = userEvent.setup()
      renderScreen()
      await screen.findByText('Este día todavía no tiene movimientos.')

      await fillForm(user, '250,50', '   ')

      expect(screen.getByLabelText('Monto en soles')).toHaveAccessibleDescription(
        'Escribe el monto en soles, por ejemplo 250.50.',
      )
      expect(screen.getByLabelText('Descripción')).toHaveAccessibleDescription(
        'Escribe una descripción.',
      )
      expect(repository.add).not.toHaveBeenCalled()
    })
  })
})
