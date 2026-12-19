import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import { usePortalHost, type PortalProps } from '../../internal/portal.js'
import * as R from '@radix-ui/react-select'
import { Check, ChevronDown } from 'lucide-react'

export type SelectProps = ComponentPropsWithRef<typeof R.Root> &
  Omit<
    ComponentPropsWithRef<typeof R.Trigger>,
    'asChild' | 'value' | 'defaultValue' | 'type' | 'onChange'
  > &
  PortalProps & { invalid?: boolean; placeholder?: string }

export function Select({
  children,
  placeholder,
  invalid,
  className,
  container,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  name,
  disabled,
  required,
  autoComplete,
  form,
  dir,
  ...trigger
}: SelectProps) {
  const host = usePortalHost(container)
  return (
    <R.Root
      {...{
        value,
        defaultValue,
        onValueChange,
        open,
        defaultOpen,
        onOpenChange,
        name,
        disabled,
        required,
        autoComplete,
        form,
        dir,
      }}
    >
      <R.Trigger
        {...trigger}
        aria-invalid={invalid ?? trigger['aria-invalid']}
        className={cn('pds-input pds-select', className)}
      >
        <R.Value placeholder={placeholder} />
        <R.Icon asChild>
          <ChevronDown size={16} aria-hidden />
        </R.Icon>
      </R.Trigger>
      <R.Portal container={host}>
        <R.Content
          className="pds-popup pds-options"
          position="popper"
          sideOffset={4}
          collisionPadding={8}
        >
          <R.ScrollUpButton className="pds-scroll" aria-label="Scroll up">
            ▲
          </R.ScrollUpButton>
          <R.Viewport>{children}</R.Viewport>
          <R.ScrollDownButton className="pds-scroll" aria-label="Scroll down">
            ▼
          </R.ScrollDownButton>
        </R.Content>
      </R.Portal>
    </R.Root>
  )
}

export type SelectItemProps = Omit<ComponentPropsWithRef<typeof R.Item>, 'asChild'>

export function SelectItem({ children, className, ...props }: SelectItemProps) {
  return (
    <R.Item {...props} className={cn('pds-option', className)}>
      <R.ItemText>{children}</R.ItemText>
      <R.ItemIndicator>
        <Check size={16} aria-hidden />
      </R.ItemIndicator>
    </R.Item>
  )
}
