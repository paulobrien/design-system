import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field, Textarea } from '../../index'

const meta = { title: 'Components/Textarea', component: Textarea } satisfies Meta<typeof Textarea>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Field label="Notes">
        <Textarea placeholder="Add a note" />
      </Field>
      <Field label="Instructions" error="Use fewer than 80 characters">
        <Textarea rows={2} />
      </Field>
      <Field label="Archive">
        <Textarea disabled defaultValue="No notes" />
      </Field>
    </div>
  ),
}
