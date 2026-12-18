import type { ReactNode } from 'react'
import { Button as ShadcnButton } from './shadcn/button'

export interface ButtonProps {
  children: ReactNode
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

export function Button({ children, type = 'button', disabled = false, onClick }: ButtonProps) {
  return (
    <ShadcnButton type={type} disabled={disabled} onClick={onClick}>
      {children}
    </ShadcnButton>
  )
}
