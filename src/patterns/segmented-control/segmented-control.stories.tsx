import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Columns3, Rows3 } from 'lucide-react'
import { SegmentedControl } from '../../index'
export default { title: 'Patterns/SegmentedControl' } satisfies Meta

function Example() {
  const [view, setView] = useState('list')
  return (
    <SegmentedControl
      label="View"
      value={view}
      onValueChange={setView}
      options={[
        { value: 'list', label: 'List', icon: <Rows3 aria-hidden /> },
        { value: 'board', label: 'Board', icon: <Columns3 aria-hidden /> },
      ]}
    />
  )
}
export const Default: StoryObj = { render: () => <Example /> }
