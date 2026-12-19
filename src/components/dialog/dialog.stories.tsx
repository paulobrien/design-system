import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '../../index'

const meta = { title: 'Components/Dialog', component: Dialog } satisfies Meta<typeof Dialog>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="row">
      <Dialog>
        <DialogTrigger asChild>
          <Button>Review changes</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Review changes</DialogTitle>
          <DialogDescription>Invoices will go to the new billing address.</DialogDescription>
          <DialogClose asChild>
            <Button variant="outline">Back to editing</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </div>
  ),
}
