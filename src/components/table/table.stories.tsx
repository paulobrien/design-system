import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Badge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../index'

const meta = { title: 'Components/Table', component: Table } satisfies Meta<typeof Table>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Table>
        <TableCaption>December invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Number</TableHead>
            <TableHead scope="col">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>1042</TableCell>
            <TableCell>
              <Badge variant="success">Paid</Badge>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>1043</TableCell>
            <TableCell>
              <Badge variant="warning">Due</Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
}
