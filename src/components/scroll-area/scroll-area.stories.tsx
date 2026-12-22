import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, ScrollArea } from '../../index'

const meta = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  args: { label: 'Delivery log' },
} satisfies Meta<typeof ScrollArea>
export default meta

export const Default: StoryObj = {
  render: () => (
    <Card>
      <ScrollArea label="Delivery log" style={{ maxHeight: '8rem' }}>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index}>Parcel {index + 1} left the depot</p>
        ))}
      </ScrollArea>
    </Card>
  ),
}
