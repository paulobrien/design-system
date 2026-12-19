import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../index'
import { useState } from 'react'

function Example() {
  const [sort, setSort] = useState('Name')
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Sort by {sort}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem onSelect={() => setSort('Name')}>Name</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setSort('Date')}>Date</DropdownMenuItem>
        <DropdownMenuItem disabled>Balance</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const meta = { title: 'Components/DropdownMenu', component: DropdownMenu } satisfies Meta<
  typeof DropdownMenu
>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <Example />
    </div>
  ),
}
