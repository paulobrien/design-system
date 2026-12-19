import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field, Input, Select, SelectItem, Textarea } from '../../index'

const meta = { title: 'Components/Field', component: Field } satisfies Meta<typeof Field>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Field label="Email" description="Used for receipts" error="Enter a complete address">
        <Input type="email" defaultValue="alex@" />
      </Field>
      <Field label="Message" description="Optional">
        <Textarea />
      </Field>
      <Field label="Delivery" error="Choose a delivery method">
        <Select placeholder="Choose method">
          <SelectItem value="post">Post</SelectItem>
          <SelectItem value="email">Email</SelectItem>
        </Select>
      </Field>
    </div>
  ),
}
