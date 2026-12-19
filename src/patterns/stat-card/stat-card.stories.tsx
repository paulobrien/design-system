import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatCard } from '../../index'
export default { title: 'Patterns/StatCard', component: StatCard } satisfies Meta<typeof StatCard>
export const Default: StoryObj = {
  render: () => (
    <div className="stack">
      <StatCard label="Orders" value="426" trend="up" delta="12% this month" />
      <StatCard variant="emphasis" label="Returns" value="14" trend="flat" />
      <StatCard
        variant="attention"
        label="Unpaid"
        value="£740"
        trend="down"
        delta="£90 this week"
      />
    </div>
  ),
}
