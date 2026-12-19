import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox, Input, Label } from '../../index'
import { useId } from 'react'

function Example() {
  const id = useId()
  return (
    <>
      <Label htmlFor={id}>Account name</Label>
      <Input id={id} />
      <Label>
        <Checkbox /> Send receipt
      </Label>
    </>
  )
}

const meta = { title: 'Components/Label', component: Label } satisfies Meta<typeof Label>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Example />
    </div>
  ),
}
