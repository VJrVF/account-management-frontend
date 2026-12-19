import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addMovement } from '../../dependencies'
import type { AccountDayRef, NewMovement } from '../../domain/movement'
import { movementsQueryKey } from './query-keys'

/** On success, reads the list again instead of patching it by hand. */
export function useAddMovement(day: AccountDayRef) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (movement: NewMovement) => addMovement(day, movement),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: movementsQueryKey(day) }),
  })
}
