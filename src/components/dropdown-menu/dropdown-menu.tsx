import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import { usePortalHost, type PortalProps } from '../../internal/portal.js'
import * as R from '@radix-ui/react-dropdown-menu'
import { Check } from 'lucide-react'

export const DropdownMenu = R.Root

export type DropdownMenuProps = ComponentPropsWithRef<typeof R.Root>

export const DropdownMenuTrigger = R.Trigger

export type DropdownMenuContentProps = ComponentPropsWithRef<typeof R.Content> & PortalProps

export function DropdownMenuContent({ container, className, ...props }: DropdownMenuContentProps) {
  return (
    <R.Portal container={usePortalHost(container)}>
      <R.Content
        sideOffset={6}
        collisionPadding={8}
        {...props}
        className={cn('pds-popup pds-dropdown-menu', className)}
      />
    </R.Portal>
  )
}

export type DropdownMenuItemProps = ComponentPropsWithRef<typeof R.Item>

export function DropdownMenuItem({ className, ...props }: DropdownMenuItemProps) {
  return <R.Item {...props} className={cn('pds-option', className)} />
}

export type DropdownMenuRadioGroupProps = ComponentPropsWithRef<typeof R.RadioGroup> & {
  /** Says what is chosen, such as Sort by. */
  'aria-label': string
}

/** Choices in a menu, one of which is current. */
export function DropdownMenuRadioGroup(props: DropdownMenuRadioGroupProps) {
  return <R.RadioGroup {...props} />
}

export type DropdownMenuRadioItemProps = Omit<ComponentPropsWithRef<typeof R.RadioItem>, 'asChild'>

/** The current choice has a tick, because a background shows which item has focus. */
export function DropdownMenuRadioItem({
  children,
  className,
  ...props
}: DropdownMenuRadioItemProps) {
  return (
    <R.RadioItem {...props} className={cn('pds-option', className)}>
      <span>{children}</span>
      <R.ItemIndicator className="pds-option-tick">
        <Check size={16} aria-hidden />
      </R.ItemIndicator>
    </R.RadioItem>
  )
}
