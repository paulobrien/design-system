import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cn } from '../../internal/cn.js'

export type PageHeaderProps = Omit<ComponentPropsWithRef<'header'>, 'children' | 'title'> & {
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  /** `compact` suits a page to work in, beside a SideNav. */
  size?: 'default' | 'compact'
}

export function PageHeader({
  title,
  description,
  actions,
  size = 'default',
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header
      {...props}
      className={cn('pds-page-header', size === 'compact' && 'pds-page-header-compact', className)}
    >
      <div>
        <h1>{title}</h1>
        {description != null && <div className="pds-pattern-description">{description}</div>}
      </div>
      {actions && <div className="pds-actions">{actions}</div>}
    </header>
  )
}
