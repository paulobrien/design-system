import { useState, type ReactElement, type ReactNode } from 'react'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  type DialogProps,
  type DialogContentProps,
} from '../../components/dialog/dialog.js'
import { Button } from '../../components/button/button.js'
import { Alert } from '../../components/alert/alert.js'

export type ConfirmDialogProps = Pick<DialogProps, 'open' | 'defaultOpen' | 'onOpenChange'> &
  Pick<DialogContentProps, 'container' | 'className' | 'ref'> & {
    trigger: ReactElement
    title: ReactNode
    description: ReactNode
    confirmLabel: string
    cancelLabel?: string
    variant?: 'primary' | 'destructive'
    onConfirm: () => void | Promise<void>
    loading?: boolean
    errorMessage?: string
  }

export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  variant = 'primary',
  onConfirm,
  loading = false,
  errorMessage = 'Could not complete this action. Please try again.',
  open,
  defaultOpen = false,
  onOpenChange,
  ...content
}: ConfirmDialogProps) {
  const [localOpen, setLocalOpen] = useState(defaultOpen)
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const busy = loading || pending
  function changeOpen(next: boolean) {
    if (open === undefined) setLocalOpen(next)
    setFailed(false)
    onOpenChange?.(next)
  }
  async function confirm() {
    if (busy) return
    setPending(true)
    setFailed(false)
    try {
      await onConfirm()
    } catch {
      setFailed(true)
      return
    } finally {
      setPending(false)
    }
    changeOpen(false)
  }
  return (
    <Dialog
      open={open ?? localOpen}
      onOpenChange={(next) => {
        if (next || !busy) changeOpen(next)
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent {...content}>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
        {failed && <Alert variant="destructive">{errorMessage}</Alert>}
        <div className="pds-actions">
          <DialogClose asChild>
            <Button disabled={busy} variant="outline">
              {cancelLabel}
            </Button>
          </DialogClose>
          <Button variant={variant} loading={busy} onClick={confirm}>
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
