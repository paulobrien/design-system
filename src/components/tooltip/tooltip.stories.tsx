import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../index'

const meta = { title: 'Components/Tooltip', component: Tooltip } satisfies Meta<typeof Tooltip>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <TooltipProvider>
        {(['top', 'bottom'] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline">{side === 'top' ? 'Archive' : 'Restore'}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>
              {side === 'top' ? 'Move to archived contacts' : 'Return to active contacts'}
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </div>
  ),
}
