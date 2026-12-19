import type { Meta, StoryObj } from '@storybook/react-vite'
import sample from './customer-list.stories'
import './flair-variants.css'

const meta = { title: 'Samples/Flair variants' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

// Reuse the original story's entire interactive screen, without its decorators.
const CustomerList = sample.render

function screen(direction: 'a' | 'b' | 'c', sampleTheme: 'light' | 'dark') {
  return {
    parameters: { sampleTheme },
    render: () => (
      <div className={`flair variant-${direction}`}>
        <CustomerList />
      </div>
    ),
  }
}

export const VariantALight: Story = { name: 'A · Navy & Brass · Light', ...screen('a', 'light') }

export const VariantADark: Story = { name: 'A · Navy & Brass · Dark', ...screen('a', 'dark') }

export const VariantBLight: Story = { name: 'B · Editorial · Light', ...screen('b', 'light') }

export const VariantBDark: Story = { name: 'B · Editorial · Dark', ...screen('b', 'dark') }

export const VariantCLight: Story = { name: 'C · Rich Navy · Light', ...screen('c', 'light') }

export const VariantCDark: Story = { name: 'C · Rich Navy · Dark', ...screen('c', 'dark') }
