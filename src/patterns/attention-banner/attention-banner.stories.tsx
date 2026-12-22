import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell } from 'lucide-react'
import { AttentionBanner } from '../../index'
export default { title: 'Patterns/AttentionBanner', component: AttentionBanner } satisfies Meta<
  typeof AttentionBanner
>
export const Default: StoryObj = {
  render: () => (
    <div className="stack">
      <AttentionBanner
        icon={<Bell />}
        title="3 invoices need approval"
        description="North Shore, Fern & Co and 1 more"
        action={<a href="#review">Review 3</a>}
      />
      <AttentionBanner title="Your trial ends on Friday" />
    </div>
  ),
}
