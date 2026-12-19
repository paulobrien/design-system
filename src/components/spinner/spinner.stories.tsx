import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from '../../index'

const meta = { title: 'Components/Spinner', component: Spinner } satisfies Meta<typeof Spinner>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <Spinner size={16} />
      <Spinner label="Loading contacts" />
      <Spinner size={32} label="Refreshing invoices" />
    </div>
  ),
}
