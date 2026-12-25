import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DetailPanel, ListRow } from '../../index'
export default { title: 'Patterns/ListRow and DetailPanel' } satisfies Meta

const rows = [
  { id: 'a', title: 'Pricing review', meta: '10:42', text: 'Three options to compare.' },
  { id: 'b', title: 'Onboarding', meta: 'Yesterday', text: 'What a new customer sees first.' },
]
function Example() {
  const [open, setOpen] = useState<string | null>('a')
  const row = rows.find(({ id }) => id === open)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '18rem 18rem', gap: '1.5rem' }}>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
        {rows.map(({ id, title, meta, text }) => (
          <li key={id}>
            <ListRow
              href={`#${id}`}
              title={title}
              meta={meta}
              description={text}
              current={id === open}
              onClick={() => setOpen(id)}
            />
          </li>
        ))}
      </ul>
      {row && (
        <DetailPanel title={row.title} onClose={() => setOpen(null)}>
          {row.text}
        </DetailPanel>
      )}
    </div>
  )
}
export const Default: StoryObj = { render: () => <Example /> }
