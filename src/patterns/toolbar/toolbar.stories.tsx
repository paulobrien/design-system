import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Input, Toolbar } from '../../index'
export default { title: 'Patterns/Toolbar' } satisfies Meta

export const Default: StoryObj = {
  render: () => (
    <Toolbar label="Notes">
      <Input type="search" aria-label="Search notes" placeholder="Search" />
      <Button variant="outline">Sort</Button>
      <Button>New note</Button>
    </Toolbar>
  ),
}
