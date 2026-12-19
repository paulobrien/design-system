import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from '../../index'

const meta = { title: 'Components/Alert', component: Alert } satisfies Meta<typeof Alert>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Alert variant="default">Account summary ready</Alert>
      <Alert variant="success">Saved changes</Alert>
      <Alert variant="warning">Payment due tomorrow</Alert>
      <Alert variant="info">New invoice available</Alert>
      <Alert variant="destructive">Could not save changes</Alert>
    </div>
  ),
}
