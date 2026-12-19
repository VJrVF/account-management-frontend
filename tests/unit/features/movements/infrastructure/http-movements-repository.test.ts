import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/shared/api/api-error'
import { createHttpClient } from '@/shared/api/http-client'
import type { MovementsRepository } from '@/features/movements/application/ports/movements-repository'
import { createHttpMovementsRepository } from '@/features/movements/infrastructure/http-movements-repository'

const day = { accountNumber: '104020010', date: '2026-11-16' }

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('http movements repository', () => {
  const fetchMock = vi.fn<typeof fetch>()
  let repository: MovementsRepository

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
    repository = createHttpMovementsRepository(createHttpClient('/v1'))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('lists the movements of the day it reads from the api', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(200, {
        accountNumber: '104020010',
        date: '2026-11-16',
        status: 'OPEN',
        currency: 'PEN',
        openingBalanceInCents: 100000,
        movements: [{ kind: 'CREDIT', amountInCents: 25000, description: 'Cobranza' }],
        calculatedClosingInCents: 125000,
      }),
    )

    const movements = await repository.list(day)

    expect(fetchMock).toHaveBeenCalledWith(
      '/v1/account-days/104020010/2026-11-16',
      expect.objectContaining({ method: 'GET' }),
    )
    expect(movements).toEqual([{ kind: 'CREDIT', amountInCents: 25000, description: 'Cobranza' }])
  })

  it('adds a movement with its amount in cents and its currency', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 201 }))

    await repository.add(day, {
      kind: 'DEBIT',
      amountInCents: 10000,
      currency: 'PEN',
      description: 'Pago',
    })

    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe('/v1/account-days/104020010/2026-11-16/movements')
    expect(init?.method).toBe('POST')
    expect(JSON.parse(String(init?.body))).toEqual({
      kind: 'DEBIT',
      amountInCents: 10000,
      currency: 'PEN',
      description: 'Pago',
    })
  })

  it('turns a business error of the api into an ApiError with its code, message and details', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(400, {
        error: {
          code: 'DAY_NOT_FOUND',
          message: 'El día de la cuenta no existe.',
          details: ['La cuenta 104020010 no tiene el día 2026-11-16.'],
        },
      }),
    )

    const failure = await repository.list(day).catch((error: unknown) => error)

    expect(failure).toBeInstanceOf(ApiError)
    expect(failure).toMatchObject({
      code: 'DAY_NOT_FOUND',
      message: 'El día de la cuenta no existe.',
      details: ['La cuenta 104020010 no tiene el día 2026-11-16.'],
    })
  })

  it('answers with a generic message when the api rejects a badly written request', async () => {
    // A 422 is NestJS's default body, not the shape of a business error.
    fetchMock.mockResolvedValue(
      jsonResponse(422, {
        message: ['description should not be empty'],
        error: 'Unprocessable Entity',
        statusCode: 422,
      }),
    )

    const failure = repository.add(day, {
      kind: 'CREDIT',
      amountInCents: 1,
      currency: 'PEN',
      description: '',
    })

    await expect(failure).rejects.toMatchObject({
      code: 'UNEXPECTED_RESPONSE',
      message: 'El servidor respondió con un error inesperado.',
    })
  })

  it('answers with a generic message when the server cannot be reached', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(repository.list(day)).rejects.toMatchObject({
      code: 'NETWORK_ERROR',
      message: 'No se pudo conectar con el servidor.',
    })
  })

  it('answers with a generic message when an error comes without the shape of the api', async () => {
    fetchMock.mockResolvedValue(new Response('Internal Server Error', { status: 500 }))

    await expect(repository.list(day)).rejects.toMatchObject({
      code: 'UNEXPECTED_RESPONSE',
      message: 'El servidor respondió con un error inesperado.',
    })
  })
})
