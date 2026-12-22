import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type ScrollAreaProps = ComponentPropsWithRef<'div'> & {
  /** Names the area, because the keyboard can reach it to scroll. */
  label: string
}

/** A thin, quiet scroll bar for content with a set height or width. */
export function ScrollArea({ label, className, ...props }: ScrollAreaProps) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      {...props}
      className={cn('pds-scroll-area', className)}
    />
  )
}
