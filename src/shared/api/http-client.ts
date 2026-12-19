import { ApiError } from './api-error'

export interface HttpClient {
  get<T>(path: string): Promise<T>
  post<T = unknown>(path: string, body: unknown): Promise<T>
}

export function createHttpClient(baseUrl: string): HttpClient {
  return {
    get<T>(path: string) {
      return request<T>(`${baseUrl}${path}`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      })
    },
    post<T>(path: string, body: unknown) {
      return request<T>(`${baseUrl}${path}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
    },
  }
}

/** In development, Vite's proxy forwards `/v1` to the backend. */
export const apiClient = createHttpClient('/v1')

async function request<T>(url: string, init: RequestInit): Promise<T> {
  const response = await fetch(url, init).catch(() => {
    throw networkError()
  })
  const body = await readJson(response).catch(() => {
    throw networkError()
  })
  if (!response.ok) throw toApiError(body)
  return body as T
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text()
  if (text === '') return undefined
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

function networkError(): ApiError {
  return new ApiError('NETWORK_ERROR', 'No se pudo conectar con el servidor.')
}

function toApiError(body: unknown): ApiError {
  const error = isRecord(body) ? body.error : undefined
  if (isRecord(error) && typeof error.code === 'string' && typeof error.message === 'string') {
    const details = Array.isArray(error.details)
      ? error.details.filter((detail): detail is string => typeof detail === 'string')
      : []
    return new ApiError(error.code, error.message, details)
  }
  return new ApiError('UNEXPECTED_RESPONSE', 'El servidor respondió con un error inesperado.')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
