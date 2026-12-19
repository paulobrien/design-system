import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import * as R from '@radix-ui/react-label'

export type LabelProps = ComponentPropsWithRef<typeof R.Root>

export function Label({ className, ...props }: LabelProps) {
  return <R.Root {...props} className={cn('pds-label', className)} />
}
