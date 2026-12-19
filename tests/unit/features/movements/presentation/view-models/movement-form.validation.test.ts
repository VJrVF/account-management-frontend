import { describe, expect, it } from 'vitest'
import { validateMovementForm } from '@/features/movements/presentation/view-models/movement-form.validation'
import type { MovementFormValues } from '@/features/movements/presentation/view-models/movement-form.view-model'

const filled: MovementFormValues = { kind: 'DEBIT', amount: '100', description: 'Pago a proveedor' }

describe('validateMovementForm', () => {
  it('turns what the user typed into the movement the api expects: cents, currency and a trimmed description', () => {
    const result = validateMovementForm(
      { kind: 'DEBIT', amount: '0.29', description: '  Comisión  ' },
      'PEN',
    )

    expect(result).toEqual({
      ok: true,
      movement: { kind: 'DEBIT', amountInCents: 29, currency: 'PEN', description: 'Comisión' },
    })
  })

  it.each([
    ['250,50', 'Escribe el monto en soles, por ejemplo 250.50.'],
    ['', 'Escribe el monto en soles, por ejemplo 250.50.'],
    ['0.00', 'El monto debe ser mayor que cero.'],
  ])('rejects the amount %j', (amount, message) => {
    expect(validateMovementForm({ ...filled, amount }, 'PEN')).toEqual({
      ok: false,
      errors: { amount: message },
    })
  })

  it.each([
    ['   ', 'Escribe una descripción.'],
    ['a'.repeat(201), 'La descripción admite hasta 200 caracteres.'],
  ])('rejects the description %j', (description, message) => {
    expect(validateMovementForm({ ...filled, description }, 'PEN')).toEqual({
      ok: false,
      errors: { description: message },
    })
  })

  it('accepts a description of exactly 200 characters', () => {
    expect(validateMovementForm({ ...filled, description: 'a'.repeat(200) }, 'PEN').ok).toBe(true)
  })
})
