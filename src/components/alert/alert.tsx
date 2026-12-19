import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type AlertProps = ComponentPropsWithRef<'div'> & {
  variant?: 'default' | 'success' | 'warning' | 'info' | 'destructive'
}

export function Alert({ variant = 'default', className, ...props }: AlertProps) {
  return (
    <div
      role={variant === 'destructive' ? 'alert' : 'status'}
      {...props}
      className={cn('pds-alert', 'pds-tone-' + variant, className)}
    />
  )
}
