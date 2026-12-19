import { useId } from 'react'
import { Field, FieldLabel, FieldLegend, FieldSet } from './shadcn/field'
import { RadioGroup, RadioGroupItem } from './shadcn/radio-group'

export interface ChoiceOption<T extends string> {
  value: T
  label: string
}

export interface ChoiceFieldProps<T extends string> {
  label: string
  options: readonly ChoiceOption<T>[]
  value: T
  onChange: (value: T) => void
  disabled?: boolean
}

export function ChoiceField<T extends string>({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: ChoiceFieldProps<T>) {
  const id = useId()
  const legendId = `${id}-legend`

  const select = (next: string) => {
    const option = options.find((candidate) => candidate.value === next)
    if (option) onChange(option.value)
  }

  return (
    <FieldSet>
      <FieldLegend id={legendId} variant="label">
        {label}
      </FieldLegend>
      <RadioGroup
        aria-labelledby={legendId}
        value={value}
        onValueChange={select}
        disabled={disabled}
        className="flex gap-4"
      >
        {options.map((option) => {
          const optionId = `${id}-${option.value}`
          return (
            <Field
              key={option.value}
              orientation="horizontal"
              data-disabled={disabled || undefined}
              className="w-auto"
            >
              <RadioGroupItem id={optionId} value={option.value} />
              <FieldLabel htmlFor={optionId} className="font-normal">
                {option.label}
              </FieldLabel>
            </Field>
          )
        })}
      </RadioGroup>
    </FieldSet>
  )
}
