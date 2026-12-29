import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  IconButton,
} from '../../index'
import { ArrowUpDown } from 'lucide-react'
import { useState } from 'react'

function Example() {
  const [done, setDone] = useState('')
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Invoice actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onSelect={() => setDone('Duplicated')}>Duplicate</DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setDone('Archived')}>Archive</DropdownMenuItem>
          <DropdownMenuItem disabled>Refund</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <span role="status">{done}</span>
    </>
  )
}

function Choices() {
  const [sort, setSort] = useState('date')
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton variant="outline" aria-label="Sort by">
          <ArrowUpDown aria-hidden />
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuRadioGroup aria-label="Sort by" value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="date">Date changed</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="balance" disabled>
            Balance
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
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

export const RadioChoices: StoryObj = {
  render: () => (
    <div className="row">
      <Choices />
    </div>
  ),
}
