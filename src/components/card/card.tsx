import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type CardProps = ComponentPropsWithRef<'div'>

export function Card({ className, ...props }: CardProps) {
  return <div {...props} className={cn('pds-card', className)} />
}

export type CardHeaderProps = ComponentPropsWithRef<'div'>

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div {...props} className={cn('pds-card-header', className)} />
}

export type CardTitleProps = ComponentPropsWithRef<'h3'>

export function CardTitle({ className, ...props }: CardTitleProps) {
  return <h3 {...props} className={cn('pds-card-title', className)} />
}

export type CardDescriptionProps = ComponentPropsWithRef<'p'>

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <p {...props} className={cn('pds-card-description', className)} />
}

export type CardContentProps = ComponentPropsWithRef<'div'>

export function CardContent({ className, ...props }: CardContentProps) {
  return <div {...props} className={cn('pds-card-content', className)} />
}

export type CardFooterProps = ComponentPropsWithRef<'div'>

export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div {...props} className={cn('pds-card-footer', className)} />
}
