import { MovementsScreen } from '@/features/movements'
import { CURRENCY, DAY } from './config'
import { QueryProvider } from './providers/QueryProvider'

export function App() {
  return (
    <QueryProvider>
      <main className="mx-auto max-w-4xl p-6">
        <MovementsScreen day={DAY} currency={CURRENCY} />
      </main>
    </QueryProvider>
  )
}
