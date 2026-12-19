import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfirmDialog, Button } from '../../index'
export default { title: 'Patterns/ConfirmDialog', component: ConfirmDialog } satisfies Meta<
  typeof ConfirmDialog
>
export const Default: StoryObj = {
  render: () => (
    <ConfirmDialog
      trigger={<Button variant="destructive">Delete draft</Button>}
      title="Delete draft?"
      description="This action cannot be undone."
      variant="destructive"
      confirmLabel="Delete draft"
      onConfirm={() => new Promise<void>((resolve) => setTimeout(resolve, 1200))}
    />
  ),
}
export const Retry: StoryObj = {
  render: () => (
    <ConfirmDialog
      trigger={<Button>Publish changes</Button>}
      title="Publish changes?"
      description="All members will see the new version."
      confirmLabel="Publish"
      errorMessage="You are offline. Reconnect and try again."
      onConfirm={() => Promise.reject(new Error('Offline'))}
    />
  ),
}
