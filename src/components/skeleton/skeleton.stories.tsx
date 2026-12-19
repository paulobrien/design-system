import type { Meta, StoryObj } from '@storybook/react-vite'
import { Skeleton } from '../../index'

const meta = { title: 'Components/Skeleton', component: Skeleton } satisfies Meta<typeof Skeleton>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Skeleton style={{ width: 48, height: 48, borderRadius: '50%' }} />
      <Skeleton />
      <Skeleton style={{ width: '60%' }} />
    </div>
  ),
}
