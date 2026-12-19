import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label, RadioGroup, RadioGroupItem } from '../../index'

const meta = { title: 'Components/RadioGroup', component: RadioGroup } satisfies Meta<
  typeof RadioGroup
>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <RadioGroup aria-label="Delivery" defaultValue="email">
        <Label>
          <RadioGroupItem value="email" /> Email
        </Label>
        <Label>
          <RadioGroupItem value="post" /> Post
        </Label>
        <Label>
          <RadioGroupItem disabled value="courier" /> Courier
        </Label>
      </RadioGroup>
    </div>
  ),
}
