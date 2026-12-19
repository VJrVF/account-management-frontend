import { ApiError } from '@/shared/api/api-error'

/** An error as the screen shows it. */
export interface ErrorView {
  message: string
  details: readonly string[]
}

/** API errors keep their message; anything else gets a generic one. */
export function toErrorView(error: unknown): ErrorView {
  if (error instanceof ApiError) return { message: error.message, details: error.details }
  return { message: 'Ocurrió un error inesperado.', details: [] }
}
