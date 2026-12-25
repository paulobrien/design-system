import type { ReactNode } from 'react'
import { cn } from '../../internal/cn.js'
import type { FilterGroupProps, FilterOption } from '../filter-group/filter-group.js'

export type SegmentOption<Value extends string = string> = Omit<FilterOption<Value>, 'count'> & {
  icon?: ReactNode
}
export type SegmentedControlProps<Value extends string = string> = Omit<
  FilterGroupProps<Value>,
  'options'
> & { options: readonly SegmentOption<Value>[] }

/** Switches between views of the same things, such as List and Board. Use FilterGroup to narrow. */
export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onValueChange,
  className,
  ...props
}: SegmentedControlProps<Value>) {
  return (
    <div role="group" aria-label={label} {...props} className={cn('pds-segments', className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="pds-segment"
          aria-pressed={option.value === value}
          onClick={() => onValueChange(option.value)}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  )
}
