import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import { usePortalHost, type PortalProps } from '../../internal/portal.js'
import * as R from '@radix-ui/react-tooltip'

export const Tooltip = R.Root

export type TooltipProps = ComponentPropsWithRef<typeof R.Root>

export const TooltipTrigger = R.Trigger

export type TooltipContentProps = ComponentPropsWithRef<typeof R.Content> & PortalProps

export function TooltipContent({ container, className, ...props }: TooltipContentProps) {
  return (
    <R.Portal container={usePortalHost(container)}>
      <R.Content
        sideOffset={6}
        collisionPadding={8}
        {...props}
        className={cn('pds-popup pds-tooltip', className)}
      />
    </R.Portal>
  )
}

export const TooltipProvider = R.Provider
