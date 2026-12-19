import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { LoaderCircle } from 'lucide-react'

export type SpinnerProps = Omit<ComponentPropsWithRef<'span'>, 'children'> & {
  label?: string
  size?: number
}

export function Spinner({ className, label = 'Loading', size = 20, ...props }: SpinnerProps) {
  return (
    <span {...props} role="status" className={cn('pds-spinner', className)}>
      <LoaderCircle className="pds-loader" size={size} aria-hidden />
      <VisuallyHidden>{label}</VisuallyHidden>
    </span>
  )
}
