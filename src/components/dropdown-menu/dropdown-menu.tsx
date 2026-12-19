import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import { usePortalHost, type PortalProps } from '../../internal/portal.js'
import * as R from '@radix-ui/react-dropdown-menu'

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
