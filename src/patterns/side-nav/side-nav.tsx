import type { ComponentPropsWithRef, ReactNode } from 'react'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { cn } from '../../internal/cn.js'

export type SideNavProps = Omit<ComponentPropsWithRef<'nav'>, 'children'> & {
  /** Names the navigation, such as Main. */
  label: string
  /** The product name, a search button and the button that folds the bar. */
  header?: ReactNode
  /** Links that belong at the foot, such as Settings. */
  footer?: ReactNode
  /** Shows icons only. Links keep their names for assistive technology and as a tooltip. */
  collapsed?: boolean
  children: ReactNode
}

/** The main navigation of an application, in deep navy in every theme. */
export function SideNav({
  label,
  header,
  footer,
  collapsed = false,
  className,
  children,
  ...props
}: SideNavProps) {
  return (
    <nav
      aria-label={label}
      {...props}
      data-collapsed={collapsed || undefined}
      className={cn('pds-side-nav', className)}
    >
      {header}
      <div className="pds-side-nav-body">{children}</div>
      {footer && <ul className="pds-side-nav-footer">{footer}</ul>}
    </nav>
  )
}

export type SideNavSectionProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  title: string
  /** One pds-side-nav-button, such as for adding a place. Leave it out while collapsed. */
  action?: ReactNode
}

export function SideNavSection({
  title,
  action,
  className,
  children,
  ...props
}: SideNavSectionProps) {
  return (
    <div {...props} className={cn('pds-side-nav-section', className)}>
      <div className="pds-side-nav-section-header">
        <p className="pds-side-nav-title">{title}</p>
        {action}
      </div>
      <ul aria-label={title}>{children}</ul>
    </div>
  )
}

export type NavLinkProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
  /** One decorative icon. */
  icon: ReactNode
  label: string
  current?: boolean
}
export type SideNavLinkProps = NavLinkProps & {
  /** How many things need someone there. Nothing shows for zero. */
  count?: number
  /** Says what the count is, such as "3 due". */
  countLabel?: string
}

export function SideNavLink({
  icon,
  label,
  current = false,
  count = 0,
  countLabel,
  className,
  ...props
}: SideNavLinkProps) {
  return (
    <li>
      <a
        title={label}
        {...props}
        aria-current={current ? 'page' : undefined}
        className={cn('pds-side-nav-link', className)}
      >
        <span aria-hidden="true" className="pds-nav-icon">
          {icon}
        </span>
        <span className="pds-side-nav-label">{label}</span>
        {count > 0 && (
          <>
            {' '}
            <span className="pds-side-nav-count">
              <span aria-hidden={countLabel ? true : undefined} className="pds-side-nav-number">
                {count}
              </span>
              {countLabel && <VisuallyHidden>{countLabel}</VisuallyHidden>}
            </span>
          </>
        )}
      </a>
    </li>
  )
}
