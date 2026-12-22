import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import type { CategoryVariant } from '../badge/badge.js'

export type IconTileProps = ComponentPropsWithRef<'span'> & {
  variant?: CategoryVariant
}

/** Decoration only, so put the name of what it shows beside it. */
export function IconTile({ variant = 'neutral', className, ...props }: IconTileProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      className={cn('pds-icon-tile', 'pds-tone-' + variant, className)}
    />
  )
}
