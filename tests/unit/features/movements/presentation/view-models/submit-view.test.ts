import { describe, expect, it } from 'vitest'
import { ApiError } from '@/shared/api/api-error'
import { toSubmitView } from '@/features/movements/presentation/view-models/submit-view'

describe('toSubmitView', () => {
  it('is submitting while the movement is being sent', () => {
    expect(toSubmitView({ status: 'pending' })).toEqual({ status: 'submitting' })
  })

  it('shows the message of the api when it rejects the movement', () => {
    const error = new ApiError('DAY_CLOSED', 'El día ya está cerrado: no admite cambios.')

    expect(toSubmitView({ status: 'error', error })).toEqual({
      status: 'error',
      error: { message: 'El día ya está cerrado: no admite cambios.', details: [] },
    })
  })

  it.each(['idle', 'success'] as const)('is idle when the mutation is %s', (status) => {
    expect(toSubmitView({ status })).toEqual({ status: 'idle' })
  })
})
