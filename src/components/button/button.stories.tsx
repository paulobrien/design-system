import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight, Plus, Trash2 } from 'lucide-react'
import { Button } from './button'

const meta = { title: 'Components/Button', component: Button } satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'Save customer' } }

export const Variants: Story = {
  render: () => (
    <div className="row">
      <Button>Save customer</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="ghost">Dismiss</Button>
      <Button variant="destructive">Delete customer</Button>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="row">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Button key={size} size={size}>
          Save
        </Button>
      ))}
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="row">
      <Button loading>Saving customer</Button>
      <Button disabled>Save customer</Button>
      <Button variant="outline">Download all customer account statements</Button>
    </div>
  ),
}

export const Icons: Story = {
  render: () => (
    <div className="row">
      <Button>
        <Plus aria-hidden="true" />
        Add customer
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRight aria-hidden="true" />
      </Button>
      <Button variant="destructive" aria-label="Delete customer">
        <Trash2 aria-hidden="true" />
      </Button>
    </div>
  ),
}
