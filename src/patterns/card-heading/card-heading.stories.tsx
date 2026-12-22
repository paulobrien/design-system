import type { Meta, StoryObj } from '@storybook/react-vite'
import { BriefcaseBusiness, House } from 'lucide-react'
import { Card, CardContent, CardHeading } from '../../index'
export default { title: 'Patterns/CardHeading', component: CardHeading } satisfies Meta<
  typeof CardHeading
>
export const Default: StoryObj = {
  render: () => (
    <div className="stack">
      <Card size="lg">
        <CardHeading title="Home" icon={<House />} variant="teal" count={3} />
        <CardContent>Boiler service, bins and backups</CardContent>
      </Card>
      <Card size="lg">
        <CardHeading title="Work" icon={<BriefcaseBusiness />} variant="violet" count={0} />
        <CardContent>Nothing to follow up</CardContent>
      </Card>
      <Card>
        <CardHeading title="Without an icon or count" />
      </Card>
    </div>
  ),
}
