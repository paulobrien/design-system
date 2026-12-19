import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import * as R from '@radix-ui/react-toast'

export const ToastProvider = R.Provider

export const ToastClose = R.Close

export type ToastProps = ComponentPropsWithRef<typeof R.Root>

export function Toast({ className, ...props }: ToastProps) {
  return <R.Root {...props} className={cn('pds-toast pds-popup', className)} />
}

export type ToastTitleProps = ComponentPropsWithRef<typeof R.Title>

export function ToastTitle({ className, ...props }: ToastTitleProps) {
  return <R.Title {...props} className={cn('pds-toast-title', className)} />
}

export type ToastDescriptionProps = ComponentPropsWithRef<typeof R.Description>

export function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  return <R.Description {...props} className={cn('pds-toast-description', className)} />
}

export type ToastViewportProps = ComponentPropsWithRef<typeof R.Viewport>

export function ToastViewport({ className, ...props }: ToastViewportProps) {
  return <R.Viewport {...props} className={cn('pds-toast-viewport', className)} />
}
