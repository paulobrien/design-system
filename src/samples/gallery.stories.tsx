import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Inbox, MoreHorizontal, Plus, Search } from 'lucide-react'
import { PortalHost } from '../internal/portal'
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  ConfirmDialog,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  EmptyState,
  Field,
  IconButton,
  Input,
  Label,
  PageHeader,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectItem,
  Separator,
  Skeleton,
  Spinner,
  StatCard,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toast,
  ToastClose,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../index'
import './gallery.css'

const meta = { title: 'Gallery', render: () => <Gallery /> } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
export const CorporateLight: Story = { parameters: { sampleTheme: 'corporate' } }
export const CorporateDark: Story = { parameters: { sampleTheme: 'corporate', dark: true } }
export const FunLight: Story = { parameters: { sampleTheme: 'fun' } }
export const FunDark: Story = { parameters: { sampleTheme: 'fun', dark: true } }

function Gallery() {
  const [host, setHost] = useState<HTMLElement | null>(null)
  const [notice, setNotice] = useState('')
  const [filter, setFilter] = useState('')
  return (
    <main className="gallery" ref={setHost}>
      <PortalHost value={host}>
        <ToastProvider>
          <PageHeader
            title="Component gallery"
            description="Customer workspace · June 2026"
            actions={
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <IconButton variant="outline" aria-label="More actions">
                      <MoreHorizontal aria-hidden />
                    </IconButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onSelect={() => window.print()}>Print page</DropdownMenuItem>
                    <DropdownMenuItem disabled>Export CSV</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus aria-hidden />
                      Add customer
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle>Add customer</DialogTitle>
                    <DialogDescription>Start with a company name.</DialogDescription>
                    <Field label="Company">
                      <Input />
                    </Field>
                    <div className="row">
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <DialogClose asChild>
                        <Button onClick={() => setNotice('Customer added')}>Add customer</Button>
                      </DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>
              </>
            }
          />
          <div className="gallery-grid">
            <StatCard label="Active customers" value="1,284" trend="up" delta="8% this month" />
            <StatCard
              label="Revenue"
              value="£42,600"
              variant="emphasis"
              trend="up"
              delta="£2,400 this month"
            />
            <StatCard
              label="Overdue invoices"
              value="16"
              variant="attention"
              trend="down"
              delta="3 this month"
            />
            <Card>
              <h2>Customer details</h2>
              <Field label="Contact name">
                <Input defaultValue="Hannah Price" />
              </Field>
              <Field label="Email" error="Enter a complete email address.">
                <Input type="email" defaultValue="hannah@" />
              </Field>
              <Field label="Plan">
                <Select defaultValue="team">
                  <SelectItem value="team">Team</SelectItem>
                  <SelectItem value="solo">Individual</SelectItem>
                </Select>
              </Field>
              <Field label="Notes">
                <Textarea rows={2} placeholder="Add a note" />
              </Field>
              <div className="row">
                <Button onClick={() => setNotice('Draft saved')}>Save draft</Button>
                <ConfirmDialog
                  trigger={<Button variant="destructive">Delete</Button>}
                  title="Delete draft?"
                  description="Your edits will be lost."
                  confirmLabel="Delete draft"
                  variant="destructive"
                  onConfirm={() => setNotice('Draft deleted')}
                />
              </div>
            </Card>
            <Card>
              <h2>Billing</h2>
              <Tabs defaultValue="invoices">
                <TabsList aria-label="Billing">
                  <TabsTrigger value="invoices">Invoices</TabsTrigger>
                  <TabsTrigger value="credits">Credits</TabsTrigger>
                </TabsList>
                <TabsContent value="invoices">
                  <Table aria-label="Recent invoices">
                    <TableHeader>
                      <TableRow>
                        <TableHead scope="col">Invoice</TableHead>
                        <TableHead scope="col">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(['success', 'info', 'warning'] as const).map((variant, i) => (
                        <TableRow key={variant}>
                          <TableCell>INV-{2042 - i}</TableCell>
                          <TableCell>
                            <Badge variant={variant}>{['Paid', 'Open', 'Due soon'][i]}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TabsContent>
                <TabsContent value="credits">No credits issued.</TabsContent>
              </Tabs>
              <Separator />
              <Label>
                <Switch defaultChecked /> Email reminders
              </Label>
              <RadioGroup defaultValue="monthly" aria-label="Billing frequency">
                <Label>
                  <RadioGroupItem value="monthly" /> Monthly
                </Label>
                <Label>
                  <RadioGroupItem value="annual" /> Annual
                </Label>
              </RadioGroup>
              <Label>
                <Checkbox defaultChecked /> Attach receipts
              </Label>
              <Button variant="secondary" onClick={() => setNotice('Preferences saved')}>
                Save preferences
              </Button>
            </Card>
            <Card>
              <h2>Activity</h2>
              <Alert variant="info">Next statement arrives on 1 July.</Alert>
              <div className="row">
                <Spinner label="Loading activity" />
                <Skeleton style={{ flex: 1 }} />
                <Button size="sm" loading>
                  Syncing
                </Button>
              </div>
              <Separator />
              <div className="row">
                <Input
                  type="search"
                  aria-label="Search messages"
                  placeholder="Search messages"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                />
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <IconButton
                        variant="ghost"
                        aria-label="Focus search"
                        onClick={() =>
                          host?.querySelector<HTMLInputElement>('input[type=search]')?.focus()
                        }
                      >
                        <Search aria-hidden />
                      </IconButton>
                    </TooltipTrigger>
                    <TooltipContent>Focus search</TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <EmptyState
                icon={<Inbox />}
                title="No messages"
                description="Try another search or clear the filters."
                action={
                  <Button variant="outline" disabled={!filter} onClick={() => setFilter('')}>
                    Clear filters
                  </Button>
                }
              />
            </Card>
          </div>
          <Toast
            open={!!notice}
            onOpenChange={(open) => {
              if (!open) setNotice('')
            }}
          >
            <ToastTitle>{notice}</ToastTitle>
            <ToastClose asChild>
              <Button variant="ghost">Dismiss</Button>
            </ToastClose>
          </Toast>
          <ToastViewport />
        </ToastProvider>
      </PortalHost>
    </main>
  )
}
