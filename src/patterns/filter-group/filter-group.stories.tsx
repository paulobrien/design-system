import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FilterGroup } from '../../index'
export default { title: 'Patterns/FilterGroup' } satisfies Meta

function Example() {
  const [status, setStatus] = useState('all')
  return (
    <FilterGroup
      label="Status"
      value={status}
      onValueChange={setStatus}
      options={[
        { value: 'all', label: 'All', count: 12 },
        { value: 'open', label: 'Open', count: 9 },
        { value: 'overdue', label: 'Overdue', count: 3 },
      ]}
    />
  )
}
export const Default: StoryObj = { render: () => <Example /> }
