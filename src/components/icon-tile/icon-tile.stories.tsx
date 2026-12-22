import type { Meta, StoryObj } from '@storybook/react-vite'
import { BriefcaseBusiness, House, Tag, Users } from 'lucide-react'
import { IconTile } from '../../index'

const meta = { title: 'Components/IconTile', component: IconTile } satisfies Meta<typeof IconTile>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <IconTile variant="teal">
        <House />
      </IconTile>
      <IconTile variant="violet">
        <BriefcaseBusiness />
      </IconTile>
      <IconTile variant="pink">
        <Users />
      </IconTile>
      <IconTile>
        <Tag />
      </IconTile>
    </div>
  ),
}
