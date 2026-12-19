import type { Meta, StoryObj } from '@storybook/react-vite'
import { Inbox } from 'lucide-react'
import { EmptyState, Button } from '../../index'
export default { title: 'Patterns/EmptyState', component: EmptyState } satisfies Meta<
  typeof EmptyState
>
export const Default: StoryObj = {
  render: () => (
    <EmptyState
      icon={<Inbox />}
      title="No messages"
      description="New messages will appear here."
      action={<Button>Compose message</Button>}
    />
  ),
}
