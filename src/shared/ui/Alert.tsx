import { Alert as ShadcnAlert, AlertDescription, AlertTitle } from './shadcn/alert'

export type AlertTone = 'neutral' | 'error'

export interface AlertProps {
  title: string
  tone?: AlertTone
  details?: readonly string[]
}

const variants = { neutral: 'default', error: 'destructive' } as const satisfies Record<
  AlertTone,
  string
>

// An error interrupts the screen reader; a neutral notice waits its turn.
const roles = { neutral: 'status', error: 'alert' } as const satisfies Record<AlertTone, string>

export function Alert({ title, tone = 'neutral', details = [] }: AlertProps) {
  return (
    <ShadcnAlert variant={variants[tone]} role={roles[tone]}>
      <AlertTitle>{title}</AlertTitle>
      {details.length > 0 && (
        <AlertDescription>
          <ul className="list-disc pl-4">
            {details.map((detail, index) => (
              <li key={`${index}-${detail}`}>{detail}</li>
            ))}
          </ul>
        </AlertDescription>
      )}
    </ShadcnAlert>
  )
}
