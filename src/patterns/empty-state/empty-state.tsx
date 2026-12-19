import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cn } from '../../internal/cn.js'

export type EmptyStateProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'title'> & {
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div {...props} className={cn('pds-empty-state', className)}>
      {icon && <span aria-hidden="true">{icon}</span>}
      <h2>{title}</h2>
      {description != null && <div className="pds-pattern-description">{description}</div>}
      {action}
    </div>
  )
}
