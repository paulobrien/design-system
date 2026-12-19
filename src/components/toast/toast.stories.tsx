import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Button,
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '../../index'
import { PortalHost } from '../../internal/portal'
import { useContext, useState } from 'react'

function Example() {
  const host = useContext(PortalHost)
  const specimen = host && `${host.dataset.theme} ${host.dataset.mode}`
  const [open, setOpen] = useState(false)
  return (
    <ToastProvider>
      <Button onClick={() => setOpen(true)}>Save changes</Button>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>Changes saved</ToastTitle>
        <ToastDescription>Your billing address is up to date.</ToastDescription>
        <ToastClose asChild>
          <Button variant="ghost" size="sm">
            Dismiss
          </Button>
        </ToastClose>
      </Toast>
      <ToastViewport
        label={specimen ? `Notifications for ${specimen}${open ? ' ({hotkey})' : ''}` : undefined}
        hotkey={open ? undefined : []}
      />
    </ToastProvider>
  )
}

const meta = { title: 'Components/Toast', component: Toast } satisfies Meta<typeof Toast>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <Example />
    </div>
  ),
}
