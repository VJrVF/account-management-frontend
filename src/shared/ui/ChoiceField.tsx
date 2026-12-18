import { useId } from 'react'
import { Label } from './shadcn/label'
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
  const labelId = `${id}-label`

  const select = (next: string) => {
    const option = options.find((candidate) => candidate.value === next)
    if (option) onChange(option.value)
  }

  return (
    <div className="grid gap-2">
      <span id={labelId} className="text-sm leading-none font-medium">
        {label}
      </span>
      <RadioGroup
        aria-labelledby={labelId}
        value={value}
        onValueChange={select}
        disabled={disabled}
        className="flex gap-4"
      >
        {options.map((option) => {
          const optionId = `${id}-${option.value}`
          return (
            <div key={option.value} className="flex items-center gap-2">
              <RadioGroupItem id={optionId} value={option.value} />
              <Label htmlFor={optionId}>{option.label}</Label>
            </div>
          )
        })}
      </RadioGroup>
    </div>
  )
}
