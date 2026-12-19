import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageHeader, Button } from '../../index'
export default { title: 'Patterns/PageHeader', component: PageHeader } satisfies Meta<
  typeof PageHeader
>
export const Default: StoryObj = {
  render: () => (
    <PageHeader
      title="Customers"
      description="Manage accounts and contacts."
      actions={
        <>
          <Button variant="outline">Export list</Button>
          <Button>Add customer</Button>
        </>
      }
    />
  ),
}
