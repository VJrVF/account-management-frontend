import { useId } from 'react'
import { Input } from './shadcn/input'
import { Label } from './shadcn/label'

export interface TextFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  inputMode?: 'text' | 'decimal'
  disabled?: boolean
}

export function TextField({
  label,
  value,
  onChange,
  error,
  placeholder,
  inputMode = 'text',
  disabled = false,
}: TextFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
