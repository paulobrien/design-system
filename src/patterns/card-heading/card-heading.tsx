import type { ComponentPropsWithRef, ReactNode } from 'react'
import { Badge, type CategoryVariant } from '../../components/badge/badge.js'
import { IconTile } from '../../components/icon-tile/icon-tile.js'
import { cn } from '../../internal/cn.js'

export type CardHeadingProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'title'> & {
  title: ReactNode
  icon?: ReactNode
  /** How many things the card holds. */
  count?: number
  /** Colours the icon and the count. */
  variant?: CategoryVariant
  level?: 2 | 3 | 4
}

export function CardHeading({
  title,
  icon,
  count,
  variant = 'neutral',
  level = 3,
  className,
  ...props
}: CardHeadingProps) {
  const Heading = `h${level}` as const
  return (
    <div {...props} className={cn('pds-card-heading', className)}>
      {icon && <IconTile variant={variant}>{icon}</IconTile>}
      <Heading className="pds-card-title">{title}</Heading>
      {count !== undefined && <Badge variant={variant}>{count}</Badge>}
    </div>
  )
}
