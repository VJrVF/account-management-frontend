import { apiClient } from '@/shared/api/http-client'
import { makeAddMovement } from './application/use-cases/add-movement'
import { makeListMovements } from './application/use-cases/list-movements'
import { createHttpMovementsRepository } from './infrastructure/http-movements-repository'

// The only place that knows about HTTP. Tests replace it with an in-memory repository.
const repository = createHttpMovementsRepository(apiClient)

export const listMovements = makeListMovements(repository)
export const addMovement = makeAddMovement(repository)
