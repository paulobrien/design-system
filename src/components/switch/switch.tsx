import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import * as R from '@radix-ui/react-switch'

export type SwitchProps = Omit<ComponentPropsWithRef<typeof R.Root>, 'children' | 'asChild'>

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <R.Root {...props} className={cn('pds-choice pds-switch', className)}>
      <R.Thumb className="pds-thumb" />
    </R.Root>
  )
}
