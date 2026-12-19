import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label, Switch } from '../../index'

const meta = { title: 'Components/Switch', component: Switch } satisfies Meta<typeof Switch>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Label>
        <Switch defaultChecked /> Email updates
      </Label>
      <Label>
        <Switch /> Text messages
      </Label>
      <Label>
        <Switch disabled /> Phone calls
      </Label>
    </div>
  ),
}
