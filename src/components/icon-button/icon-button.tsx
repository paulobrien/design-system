import { cn } from '../../internal/cn.js'
import { Button, type ButtonProps } from '../button/button.js'

export type IconButtonProps = ButtonProps & { 'aria-label': string }

export function IconButton({ children, className, ...props }: IconButtonProps) {
  return (
    <Button {...props} className={cn('pds-icon-button', className)}>
      {props.loading ? null : children}
    </Button>
  )
}
