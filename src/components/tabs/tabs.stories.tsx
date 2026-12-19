import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../index'

const meta = { title: 'Components/Tabs', component: Tabs } satisfies Meta<typeof Tabs>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Tabs defaultValue="open">
        <TabsList aria-label="Invoices">
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="paid">Paid</TabsTrigger>
          <TabsTrigger value="void" disabled>
            Void
          </TabsTrigger>
        </TabsList>
        <TabsContent value="open">Two invoices due</TabsContent>
        <TabsContent value="paid">No payments yet</TabsContent>
        <TabsContent value="void">No void invoices</TabsContent>
      </Tabs>
    </div>
  ),
}
