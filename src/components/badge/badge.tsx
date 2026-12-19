import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type BadgeProps = ComponentPropsWithRef<'span'> & {
  variant?: 'default' | 'success' | 'warning' | 'info' | 'destructive'
}

export function Badge({ variant = 'default', className, ...props }: BadgeProps) {
  return <span {...props} className={cn('pds-badge', 'pds-tone-' + variant, className)} />
}
