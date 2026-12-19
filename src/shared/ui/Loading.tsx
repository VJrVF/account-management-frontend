import { Spinner } from './shadcn/spinner'

export interface LoadingProps {
  label: string
}

export function Loading({ label }: LoadingProps) {
  return (
    <div role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
      {/* The spinner says "Loading" in English; screen readers read the label. */}
      <Spinner aria-hidden="true" />
      {label}
    </div>
  )
}
