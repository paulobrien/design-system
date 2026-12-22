import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

/** Tells groups apart. Neutral suits counts and anything without a colour of its own. */
export type CategoryVariant = 'neutral' | 'teal' | 'violet' | 'pink'

export type BadgeProps = ComponentPropsWithRef<'span'> & {
  variant?: 'default' | 'success' | 'warning' | 'info' | 'destructive' | CategoryVariant
}

export function Badge({ variant = 'default', className, ...props }: BadgeProps) {
  return <span {...props} className={cn('pds-badge', 'pds-tone-' + variant, className)} />
}
