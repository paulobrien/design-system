import { cn } from '../../internal/cn.js'
import { Button, type ButtonProps } from '../button/button.js'

export type IconButtonProps = ButtonProps & {
  'aria-label': string
  /** Whether what it turns on is on. Leave it out for a button that only acts. */
  pressed?: boolean
}

export function IconButton({ children, className, pressed, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      aria-pressed={pressed ?? props['aria-pressed']}
      className={cn('pds-icon-button', className)}
    >
      {props.loading ? null : children}
    </Button>
  )
}
