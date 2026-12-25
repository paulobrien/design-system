import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import { usePortalHost, type PortalProps } from '../../internal/portal.js'
import * as R from '@radix-ui/react-dialog'

export const Dialog = R.Root

export type DialogProps = ComponentPropsWithRef<typeof R.Root>

export const DialogTrigger = R.Trigger

export type DialogContentProps = ComponentPropsWithRef<typeof R.Content> &
  PortalProps & {
    /** `lg` for a form beside a preview, `xl` for a gallery. */
    size?: 'md' | 'lg' | 'xl'
  }

const SIZES = { md: '', lg: 'pds-dialog-lg', xl: 'pds-dialog-xl' }

export function DialogContent({ container, size = 'md', className, ...props }: DialogContentProps) {
  return (
    <R.Portal container={usePortalHost(container)}>
      <R.Overlay className="pds-overlay" />
      <R.Content {...props} className={cn('pds-popup pds-dialog', SIZES[size], className)} />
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
