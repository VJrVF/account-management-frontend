import { useId } from 'react'
import { Field, FieldError, FieldLabel } from './shadcn/field'
import { Input } from './shadcn/input'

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
    <Field data-invalid={error ? true : undefined} data-disabled={disabled || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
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
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  )
}
