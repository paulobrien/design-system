import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from '../../index'

const meta = { title: 'Components/Separator', component: Separator } satisfies Meta<
  typeof Separator
>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      Contact details
      <Separator />
      Preferences
      <div className="row">
        Monthly
        <Separator orientation="vertical" decorative={false} />
        Annual
      </div>
    </div>
  ),
}
