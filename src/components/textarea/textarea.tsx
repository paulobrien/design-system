import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type TextareaProps = ComponentPropsWithRef<'textarea'> & { invalid?: boolean }

export function Textarea({ invalid, className, rows = 4, ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      rows={rows}
      aria-invalid={invalid ?? props['aria-invalid']}
      className={cn('pds-input pds-textarea', className)}
    />
  )
}
