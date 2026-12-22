import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarDays } from 'lucide-react'
import { Agenda, AgendaDay, AgendaEvent, Card, CardHeading } from '../../index'
export default { title: 'Patterns/Agenda', component: Agenda } satisfies Meta<typeof Agenda>
export const Default: StoryObj = {
  render: () => (
    <Card size="lg">
      <CardHeading title="Coming up" icon={<CalendarDays />} variant="violet" />
      <Agenda>
        <AgendaDay date="2026-06-18" today>
          <AgendaEvent title="Stock take" note="All day · Warehouse" variant="teal" />
          <AgendaEvent title="Pricing review" note="14:00 · Work" variant="violet" />
        </AgendaDay>
        <AgendaDay date="2026-06-21">
          <AgendaEvent title="Summer fair" note="11:00 · Family" variant="pink" />
          <AgendaEvent title="Parcel due" note="All day" />
        </AgendaDay>
      </Agenda>
    </Card>
  ),
}
