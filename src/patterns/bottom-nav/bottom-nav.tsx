import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cn } from '../../internal/cn.js'
import type { NavLinkProps } from '../side-nav/side-nav.js'

export type BottomNavProps = ComponentPropsWithRef<'nav'> & { label: string }

/** Three to five main places on a phone, fixed to the foot of the screen in reach of a thumb. */
export function BottomNav({ label, className, children, ...props }: BottomNavProps) {
  return (
    <nav aria-label={label} {...props} className={cn('pds-bottom-nav', className)}>
      {children}
    </nav>
  )
}

export type BottomNavLinkProps = NavLinkProps
export function BottomNavLink({
  icon,
  label,
  current = false,
  className,
  ...props
}: BottomNavLinkProps) {
  return (
    <a
      {...props}
      aria-current={current ? 'page' : undefined}
      className={cn('pds-bottom-nav-item', className)}
    >
      <NavItem icon={icon}>{label}</NavItem>
    </a>
  )
}

export type BottomNavButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
  icon: ReactNode
  label: string
}
/** Opens the places that do not fit. */
export function BottomNavButton({ icon, label, className, ...props }: BottomNavButtonProps) {
  return (
    <button type="button" {...props} className={cn('pds-bottom-nav-item', className)}>
      <NavItem icon={icon}>{label}</NavItem>
    </button>
  )
}

const NavItem = ({ icon, children }: { icon: ReactNode; children: string }) => (
  <>
    <span aria-hidden="true" className="pds-nav-icon">
      {icon}
    </span>
    <span className="pds-bottom-nav-label">{children}</span>
  </>
)
