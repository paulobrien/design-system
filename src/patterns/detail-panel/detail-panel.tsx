import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { IconButton } from '../../components/icon-button/icon-button.js'
import { cn } from '../../internal/cn.js'

export type DetailPanelProps = Omit<ComponentPropsWithRef<'aside'>, 'title'> & {
  title: ReactNode
  onClose: () => void
  closeLabel?: string
}

/** The details of one thing beside the list it came from, which stays in use. */
export function DetailPanel({
  title,
  onClose,
  closeLabel = 'Close',
  className,
  children,
  ...props
}: DetailPanelProps) {
  const id = useId()
  return (
    <aside
      aria-labelledby={id}
      {...props}
      className={cn('pds-card pds-card-lg pds-detail-panel', className)}
    >
      <header className="pds-detail-panel-header">
        <h2 id={id} className="pds-card-title">
          {title}
        </h2>
        <IconButton size="sm" variant="ghost" aria-label={closeLabel} onClick={onClose}>
          <X aria-hidden />
        </IconButton>
      </header>
      {children}
    </aside>
  )
}
