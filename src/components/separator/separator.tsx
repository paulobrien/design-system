import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import * as R from '@radix-ui/react-separator'

export type SeparatorProps = ComponentPropsWithRef<typeof R.Root>

export function Separator({ className, decorative = true, ...props }: SeparatorProps) {
  return <R.Root decorative={decorative} {...props} className={cn('pds-separator', className)} />
}
