import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field, Select, SelectItem } from '../../index'

const meta = { title: 'Components/Select', component: Select } satisfies Meta<typeof Select>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Field label="Plan">
        <Select placeholder="Choose a plan" name="plan">
          <SelectItem value="standard">Standard</SelectItem>
          <SelectItem value="plus">Plus</SelectItem>
          <SelectItem value="pro" disabled>
            Pro
          </SelectItem>
        </Select>
      </Field>
      <Field label="Billing cycle">
        <Select disabled defaultValue="monthly">
          <SelectItem value="monthly">Monthly</SelectItem>
        </Select>
      </Field>
    </div>
  ),
}
