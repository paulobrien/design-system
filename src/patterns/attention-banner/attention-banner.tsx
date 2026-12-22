import type { ComponentPropsWithRef, ReactNode } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '../../internal/cn.js'

export type AttentionBannerProps = Omit<ComponentPropsWithRef<'section'>, 'children' | 'title'> & {
  title: ReactNode
  description?: ReactNode
  icon?: ReactNode
  /** One link or button, which the banner styles. */
  action?: ReactNode
}

/** One bright summary of what needs someone. Use at most one on a page, near the top. */
export function AttentionBanner({
  title,
  description,
  icon,
  action,
  className,
  ...props
}: AttentionBannerProps) {
  return (
    <section {...props} className={cn('pds-banner', className)}>
      {icon && (
        <span className="pds-banner-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <div className="pds-banner-text">
        <p className="pds-banner-title">{title}</p>
        {description != null && <p>{description}</p>}
      </div>
      {action && <Slot className="pds-button pds-banner-action">{action}</Slot>}
    </section>
  )
}
