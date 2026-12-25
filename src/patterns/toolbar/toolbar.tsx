import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type ToolbarProps = ComponentPropsWithRef<'div'> & { label: string }

/**
 * A row of controls at the top of a page or pane. They are 36px high in both themes with a mouse,
 * and keep their full height for touch.
 */
export function Toolbar({ label, className, ...props }: ToolbarProps) {
  return <div role="group" aria-label={label} {...props} className={cn('pds-toolbar', className)} />
}
