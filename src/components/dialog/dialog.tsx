import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import { usePortalHost, type PortalProps } from '../../internal/portal.js'
import * as R from '@radix-ui/react-dialog'

export const Dialog = R.Root

export type DialogProps = ComponentPropsWithRef<typeof R.Root>

export const DialogTrigger = R.Trigger

export type DialogContentProps = ComponentPropsWithRef<typeof R.Content> & PortalProps

export function DialogContent({ container, className, ...props }: DialogContentProps) {
  return (
    <R.Portal container={usePortalHost(container)}>
      <R.Overlay className="pds-overlay" />
      <R.Content {...props} className={cn('pds-popup pds-dialog', className)} />
    </R.Portal>
  )
}

export const DialogClose = R.Close

export type DialogTitleProps = ComponentPropsWithRef<typeof R.Title>

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return <R.Title {...props} className={cn('pds-dialog-title', className)} />
}

export type DialogDescriptionProps = ComponentPropsWithRef<typeof R.Description>

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return <R.Description {...props} className={cn('pds-dialog-description', className)} />
}
