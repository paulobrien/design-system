import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton, type IconButtonProps } from '../../index'
import { ArrowUp, LayoutGrid, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'

const meta = { title: 'Components/IconButton', component: IconButton } satisfies Meta<
  typeof IconButton
>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <IconButton aria-label="Add customer">
        <Plus aria-hidden />
      </IconButton>
      <IconButton variant="outline" size="sm" aria-label="Add address" disabled>
        <Plus aria-hidden />
      </IconButton>
      <IconButton variant="destructive" size="lg" aria-label="Delete customer">
        <Trash2 aria-hidden />
      </IconButton>
      <IconButton loading aria-label="Adding customer">
        <Plus aria-hidden />
      </IconButton>
    </div>
  ),
}

function Toggle({ variant, size }: Pick<IconButtonProps, 'variant' | 'size'>) {
  const [cards, setCards] = useState(true)
  return (
    <IconButton
      variant={variant}
      size={size}
      aria-label="Show as cards"
      pressed={cards}
      onClick={() => setCards(!cards)}
    >
      <LayoutGrid aria-hidden />
    </IconButton>
  )
}

export const Pressed: StoryObj = {
  render: () => (
    <div className="row">
      <Toggle variant="ghost" size="sm" />
      <Toggle variant="ghost" />
      <Toggle variant="outline" size="lg" />
      <IconButton variant="outline" aria-label="Show archived" pressed={false}>
        <LayoutGrid aria-hidden />
      </IconButton>
      <IconButton variant="ghost" aria-label="Show drafts" pressed disabled>
        <LayoutGrid aria-hidden />
      </IconButton>
    </div>
  ),
}

/** It keeps focus, unlike one that is disabled. The application ignores the press. */
export const AriaDisabled: StoryObj = {
  render: () => (
    <div className="row">
      <IconButton variant="ghost" aria-label="Move Notes up" aria-disabled>
        <ArrowUp aria-hidden />
      </IconButton>
    </div>
  ),
}
