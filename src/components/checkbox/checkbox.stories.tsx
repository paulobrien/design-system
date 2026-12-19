import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox, Label } from '../../index'

const meta = { title: 'Components/Checkbox', component: Checkbox } satisfies Meta<typeof Checkbox>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Label>
        <Checkbox defaultChecked /> Email updates
      </Label>
      <Label>
        <Checkbox /> Text messages
      </Label>
      <Label>
        <Checkbox disabled /> Phone calls
      </Label>
      <Label>
        <Checkbox defaultChecked="indeterminate" /> All updates
      </Label>
    </div>
  ),
}
