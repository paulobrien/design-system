import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cn } from '../../internal/cn.js'

export type ListRowProps = Omit<ComponentPropsWithRef<'a'>, 'title' | 'children'> & {
  title: ReactNode
  /** A small icon or emoji. */
  icon?: ReactNode
  /** Right of the title, such as a time. */
  meta?: ReactNode
  /** One line under the title. */
  description?: ReactNode
  /** The row whose details are open beside the list. */
  current?: boolean
}

/** One line of a list that opens beside it. Put each in a list item. */
export function ListRow({
  title,
  icon,
  meta,
  description,
  current = false,
  className,
  ...props
}: ListRowProps) {
  return (
    <a
      {...props}
      aria-current={current ? 'true' : undefined}
      className={cn('pds-list-row', className)}
    >
      <span className="pds-list-row-head">
        {icon}
        <span className="pds-list-row-title">{title}</span>
        {meta != null && <span className="pds-list-row-meta">{meta}</span>}
      </span>
      {description != null && <span className="pds-list-row-text">{description}</span>}
    </a>
  )
}
