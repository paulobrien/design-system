import type { ComponentPropsWithRef, ReactNode } from 'react'
import { cn } from '../../internal/cn.js'

export type FilterOption<Value extends string = string> = {
  value: Value
  label: ReactNode
  count?: number
}
export type FilterGroupProps<Value extends string = string> = Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'onChange'
> & {
  /** Names the group, such as Status. */
  label: string
  options: readonly FilterOption<Value>[]
  value: Value
  onValueChange: (value: Value) => void
}

/** Narrows content that stays on the page. Use Tabs to switch between panels. */
export function FilterGroup<Value extends string>({
  label,
  options,
  value,
  onValueChange,
  className,
  ...props
}: FilterGroupProps<Value>) {
  return (
    <div role="group" aria-label={label} {...props} className={cn('pds-filter-group', className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="pds-button pds-button-sm pds-filter"
          aria-pressed={option.value === value}
          onClick={() => onValueChange(option.value)}
        >
          {option.label}
          {option.count !== undefined && <span className="pds-filter-count">{option.count}</span>}
        </button>
      ))}
    </div>
  )
}
