import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '../../index'

const meta = { title: 'Components/Badge', component: Badge } satisfies Meta<typeof Badge>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <Badge variant="default">Draft</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="warning">Due</Badge>
      <Badge variant="info">Sent</Badge>
      <Badge variant="destructive">Overdue</Badge>
    </div>
  ),
}
