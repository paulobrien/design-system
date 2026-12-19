import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import { cloneElement, useId, type ReactElement, type ReactNode } from 'react'
import { Label } from '../label/label.js'

type Control = { id?: string; invalid?: boolean; 'aria-describedby'?: string }

export type FieldProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  label: ReactNode
  description?: ReactNode
  error?: ReactNode
  children: ReactElement<Control>
}

export function Field({ label, description, error, children, className, ...props }: FieldProps) {
  const generated = useId()
  const id = children.props.id ?? generated
  const hintId = description ? generated + '-hint' : undefined
  const errorId = error ? generated + '-error' : undefined
  const describedBy = [children.props['aria-describedby'], hintId, errorId]
    .filter(Boolean)
    .join(' ')
  return (
    <div {...props} className={cn('pds-field', className)}>
      <Label htmlFor={id}>{label}</Label>
      {cloneElement(children, {
        id,
        invalid: errorId ? true : children.props.invalid,
        'aria-describedby': describedBy || undefined,
      })}
      {hintId && (
        <div className="pds-hint" id={hintId}>
          {description}
        </div>
      )}
      {errorId && (
        <div className="pds-error" id={errorId}>
          {error}
        </div>
      )}
    </div>
  )
}
