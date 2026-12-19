import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type SkeletonProps = Omit<ComponentPropsWithRef<'div'>, 'children'>

export function Skeleton({ className, ...props }: SkeletonProps) {
  return <div {...props} aria-hidden className={cn('pds-skeleton', className)} />
}
