import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../index'

const meta = { title: 'Components/Card', component: Card } satisfies Meta<typeof Card>
export default meta

export const Variants: StoryObj = {
  render: () => (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>North Shore</CardTitle>
          <CardDescription>Customer since 2022</CardDescription>
        </CardHeader>
        <CardContent>
          <Badge variant="success">Active</Badge>
        </CardContent>
        <CardFooter>
          <Button variant="outline">View account</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardContent>No pending requests</CardContent>
      </Card>
      <Card size="lg">
        <CardHeader>
          <CardTitle>Delivery notes</CardTitle>
          <CardDescription>Large, with more padding</CardDescription>
        </CardHeader>
        <CardContent>Leave parcels with reception before 17:00.</CardContent>
      </Card>
    </div>
  ),
}
