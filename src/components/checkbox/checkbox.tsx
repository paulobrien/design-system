import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import * as R from '@radix-ui/react-checkbox'
import { Check, Minus } from 'lucide-react'

export type CheckboxProps = Omit<ComponentPropsWithRef<typeof R.Root>, 'children' | 'asChild'>

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <R.Root {...props} className={cn('pds-choice pds-checkbox', className)}>
      <R.Indicator>
        <Check aria-hidden size={16} />
        <Minus aria-hidden size={16} />
      </R.Indicator>
    </R.Root>
  )
}
