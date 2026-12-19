import { type ErrorView, toErrorView } from './error-view'

/** What a form shows about sending. */
export type SubmitView =
  { status: 'idle' } | { status: 'submitting' } | { status: 'error'; error: ErrorView }

/** What this view reads from a mutation; the result of `useMutation` fits it. */
export interface MutationState {
  status: 'idle' | 'pending' | 'error' | 'success'
  error?: unknown
}

export function toSubmitView(mutation: MutationState): SubmitView {
  if (mutation.status === 'pending') return { status: 'submitting' }
  if (mutation.status === 'error') return { status: 'error', error: toErrorView(mutation.error) }
  // After a success the form is reset for the next movement.
  return { status: 'idle' }
}
