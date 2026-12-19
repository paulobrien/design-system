import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from '../../index'
import { Plus, Trash2 } from 'lucide-react'

const meta = { title: 'Components/IconButton', component: IconButton } satisfies Meta<
  typeof IconButton
>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <IconButton aria-label="Add customer">
        <Plus aria-hidden />
      </IconButton>
      <IconButton variant="outline" size="sm" aria-label="Add address" disabled>
        <Plus aria-hidden />
      </IconButton>
      <IconButton variant="destructive" size="lg" aria-label="Delete customer">
        <Trash2 aria-hidden />
      </IconButton>
      <IconButton loading aria-label="Adding customer">
        <Plus aria-hidden />
      </IconButton>
    </div>
  ),
}
