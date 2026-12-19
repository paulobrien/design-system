import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { cva, type VariantProps } from 'class-variance-authority'
import { LoaderCircle } from 'lucide-react'
import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

const buttonStyles = cva('pds-button', {
  variants: {
    variant: {
      primary: 'pds-button-primary',
      secondary: 'pds-button-secondary',
      outline: 'pds-button-outline',
      ghost: 'pds-button-ghost',
      destructive: 'pds-button-destructive',
    },
    size: { sm: 'pds-button-sm', md: 'pds-button-md', lg: 'pds-button-lg' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
})

export type ButtonProps = ComponentPropsWithRef<'button'> &
  VariantProps<typeof buttonStyles> & { loading?: boolean }

export function Button({
  variant,
  size,
  loading = false,
  disabled,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || props['aria-busy']}
      className={cn(buttonStyles({ variant, size }), className)}
    >
      {loading && (
        <>
          <LoaderCircle className="pds-loader" aria-hidden="true" />
          <VisuallyHidden>Loading</VisuallyHidden>
        </>
      )}
      {children}
    </button>
  )
}
