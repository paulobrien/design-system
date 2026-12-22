import type { Meta, StoryObj } from '@storybook/react-vite'
import { useLayoutEffect, useRef, useState } from 'react'
import tokens from './tokens.css?raw'

const meta = { title: 'Foundations' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const roles = [
  ...new Set(
    Array.from(tokens.matchAll(/(--pds-[\w-]+):\s*var\(--pds-ref-/g), (match) => match[1]),
  ),
]

function Palette() {
  const panel = useRef<HTMLDivElement>(null)
  const [values, setValues] = useState<string[]>([])
  useLayoutEffect(() => {
    const style = getComputedStyle(panel.current!)
    setValues(roles.map((role) => style.getPropertyValue(role).trim().toUpperCase()))
  }, [])

  return (
    <div ref={panel} className="stack">
      {roles.map((role, i) => (
        <div key={role} className="row">
          <span className="swatch" style={{ background: `var(${role})` }} />
          <code>{role}</code>
          <code style={{ marginLeft: 'auto' }}>{values[i]}</code>
        </div>
      ))}
    </div>
  )
}

export const Colours: Story = { render: () => <Palette /> }

const samples = {
  page: 'Customer accounts',
  section: 'Contact details',
  card: 'Billing address',
  heading: 'Outstanding balance',
  body: 'Changes apply to future invoices.',
  label: 'Email address',
  secondary: 'Updated 18 Jun 2026',
  caption: 'All amounts in GBP',
  metric: '£12,480',
}

export const Typography: Story = {
  render: () => (
    <div className="stack">
      {Object.entries(samples).map(([role, example]) => (
        <div key={role}>
          <code>--pds-type-{role}</code>
          <div
            style={{
              font: `var(--pds-type-${role})`,
              letterSpacing:
                role === 'page'
                  ? 'var(--pds-tracking-page)'
                  : role === 'heading'
                    ? 'var(--pds-heading-spacing)'
                    : undefined,
              textTransform:
                role === 'heading'
                  ? ('var(--pds-heading-case)' as React.CSSProperties['textTransform'])
                  : undefined,
            }}
          >
            {example}
          </div>
        </div>
      ))}
      <code>--pds-font-mono · INV-2026-001</code>
    </div>
  ),
}

export const Spacing: Story = {
  render: () => (
    <div className="stack">
      {[1, 2, 3, 4, 6, 8, 12, 16].map((step) => (
        <div key={step} className="spacing-step">
          <code>
            --pds-space-{step} · {step * 4}px
          </code>
          <span
            style={{
              width: `var(--pds-space-${step})`,
              height: '1rem',
              background: 'var(--pds-primary)',
            }}
          />
        </div>
      ))}
    </div>
  ),
}

export const RadiusAndShadows: Story = {
  name: 'Radius & Shadows',
  render: () => (
    <div className="stack">
      {['sm', 'control', 'tile', 'card', 'panel', 'pill'].map((name) => (
        <div
          className="sample"
          key={name}
          style={{ width: 'fit-content', borderRadius: `var(--pds-radius-${name})` }}
        >
          <code>--pds-radius-{name}</code>
        </div>
      ))}
      {['subtle', 'floating'].map((name) => (
        <div className="sample" key={name} style={{ boxShadow: `var(--pds-shadow-${name})` }}>
          <code>--pds-shadow-{name}</code>
        </div>
      ))}
    </div>
  ),
}
