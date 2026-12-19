import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type InputProps = ComponentPropsWithRef<'input'> & { invalid?: boolean }

export function Input({ type = 'text', invalid, className, ...props }: InputProps) {
  return (
    <input
      {...props}
      type={type}
      aria-invalid={invalid ?? props['aria-invalid']}
      className={cn('pds-input', className)}
    />
  )
}
