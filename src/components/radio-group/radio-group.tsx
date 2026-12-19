import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import * as R from '@radix-ui/react-radio-group'

export type RadioGroupProps = ComponentPropsWithRef<typeof R.Root>

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <R.Root {...props} className={cn('pds-radio-group', className)} />
}

export type RadioGroupItemProps = Omit<ComponentPropsWithRef<typeof R.Item>, 'children' | 'asChild'>

export function RadioGroupItem({ className, ...props }: RadioGroupItemProps) {
  return (
    <R.Item {...props} className={cn('pds-choice pds-radio-group-item', className)}>
      <R.Indicator className="pds-dot" />
    </R.Item>
  )
}
