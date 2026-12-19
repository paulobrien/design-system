import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import { Input } from './input'

const meta = { title: 'Components/Input', component: Input } satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { placeholder: 'Enter a name' },
  render: (args) => (
    <div className="stack">
      <label>
        Customer name
        <Input {...args} />
      </label>
    </div>
  ),
}

export const Types: Story = {
  render: () => (
    <div className="stack">
      <label>
        Find a customer
        <Input type="search" />
      </label>
      <label>
        Contact email
        <Input type="email" placeholder="alex@example.com" />
      </label>
      <label>
        Credit limit
        <Input type="number" min={0} />
      </label>
      <label>
        Renewal date
        <Input type="date" />
      </label>
      <label>
        Password
        <Input type="password" />
      </label>
    </div>
  ),
}

function InputStates() {
  const errorId = useId()
  return (
    <div className="stack">
      <label>
        Customer ID
        <Input disabled defaultValue="C-1042" />
      </label>
      <label>
        Account name
        <Input readOnly value="North Shore Engineering and Manufacturing Ltd" />
      </label>
      <label>
        Contact email
        <Input invalid type="email" defaultValue="alex@" aria-describedby={errorId} />
      </label>
      <span id={errorId} style={{ color: 'var(--pds-danger)' }}>
        Enter a complete email address.
      </span>
    </div>
  )
}

export const States: Story = { render: () => <InputStates /> }
