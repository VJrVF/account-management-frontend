/** The API's `{ code, message, details }`, or our own when the API is unreachable or answers something else. */
export class ApiError extends Error {
  readonly code: string
  readonly details: readonly string[]

  constructor(code: string, message: string, details: readonly string[] = []) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.details = details
  }
}
