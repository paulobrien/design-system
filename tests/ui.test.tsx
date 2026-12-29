import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axeCore from 'axe-core'
import { expect, test, vi } from 'vitest'
import {
  Alert,
  Button,
  Field,
  Input,
  Checkbox,
  Switch,
  RadioGroup,
  RadioGroupItem,
  Label,
  Select,
  SelectItem,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  ConfirmDialog,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  IconButton,
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  ToastProvider,
  Toast,
  ToastViewport,
  ToastTitle,
  ToastClose,
  PageHeader,
  EmptyState,
  StatCard,
  Agenda,
  AgendaDay,
  AgendaEvent,
  AttentionBanner,
  Card,
  CardHeading,
  FilterGroup,
  ScrollArea,
  SideNav,
  SideNavLink,
  SideNavSection,
  BottomNav,
  BottomNavButton,
  BottomNavLink,
  SegmentedControl,
  ListRow,
  DetailPanel,
  Toolbar,
} from '../src'

// jsdom has no layout or colour rendering. Scan component fragments including portals.
async function axe(root: HTMLElement = document.body) {
  const { violations } = await axeCore.run(root, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  })
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.failureSummary)])).toEqual([])
}

test('Button defaults to a non-submit action and blocks pending and disabled clicks', async () => {
  const user = userEvent.setup()
  const click = vi.fn()
  render(
    <>
      <Button onClick={click}>Save</Button>
      <Button onClick={click} loading>
        Saving
      </Button>
      <Button disabled onClick={click}>
        Remove
      </Button>
    </>,
  )
  const [save, pending, disabled] = screen.getAllByRole('button')
  expect(save).toHaveAttribute('type', 'button')
  expect(pending).toHaveAttribute('aria-busy', 'true')
  expect(pending).toBeDisabled()
  for (const button of [save, pending, disabled]) await user.click(button)
  expect(click).toHaveBeenCalledTimes(1)
  await axe()
})

test('IconButton says whether it is pressed only if it can be, and keeps its name', async () => {
  const user = userEvent.setup()
  const toggle = vi.fn()
  const buttons = (pressed: boolean) => (
    <>
      <IconButton aria-label="Show as cards" pressed={pressed} onClick={toggle}>
        <svg aria-hidden />
      </IconButton>
      <IconButton aria-label="Add note">
        <svg aria-hidden />
      </IconButton>
    </>
  )
  const { rerender } = render(buttons(false))
  const button = screen.getByRole('button', { name: 'Show as cards' })
  expect(button).toHaveAttribute('aria-pressed', 'false')
  expect(screen.getByRole('button', { name: 'Add note' })).not.toHaveAttribute('aria-pressed')
  await user.tab()
  await user.keyboard(' ')
  expect(toggle).toHaveBeenCalledOnce()
  rerender(buttons(true))
  expect(screen.getByRole('button', { name: 'Show as cards', pressed: true })).toBe(button)
  await axe()
})

test('DropdownMenu ticks the current choice and takes another from the keyboard', async () => {
  const user = userEvent.setup()
  const choose = vi.fn()
  const menu = (sort: string) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Sort</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup aria-label="Sort by" value={sort} onValueChange={choose}>
          <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="balance" disabled>
            Balance
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuItem>Reset</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
  const { rerender } = render(menu('name'))
  const trigger = screen.getByRole('button', { name: 'Sort' })
  await user.tab()
  await user.keyboard('{Enter}')
  expect(screen.getByRole('group', { name: 'Sort by' })).toBeInTheDocument()
  const name = screen.getByRole('menuitemradio', { name: 'Name' })
  const date = screen.getByRole('menuitemradio', { name: 'Date' })
  expect(name).toBeChecked()
  expect(name.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  expect(date).not.toBeChecked()
  expect(date.querySelector('svg')).toBeNull()
  await axe(screen.getByRole('menu'))
  await waitFor(() => expect(name).toHaveFocus())
  await user.keyboard('{ArrowDown}')
  await waitFor(() => expect(date).toHaveFocus())
  await user.keyboard('{Enter}')
  expect(choose).toHaveBeenCalledExactlyOnceWith('date')
  await waitFor(() => expect(trigger).toHaveFocus())
  expect(screen.queryByRole('menu')).toBeNull()
  rerender(menu('date'))
  await user.keyboard('{Enter}')
  expect(screen.getByRole('menuitemradio', { checked: true })).toHaveTextContent('Date')
})

test('Field preserves explicit IDs and descriptions and clears resolved errors', async () => {
  function form(error?: string) {
    return (
      <>
        <span id="extra">Work only.</span>
        <Field label="Email" description="Required." error={error}>
          <Input id="email" aria-describedby="extra" />
        </Field>
      </>
    )
  }
  const { rerender } = render(form('Invalid address.'))
  const input = screen.getByRole('textbox', { name: 'Email' })
  expect(input.id).toBe('email')
  expect(input).toBeInvalid()
  expect(input).toHaveAccessibleDescription('Work only. Required. Invalid address.')
  await axe()
  rerender(form())
  expect(input).toBeValid()
  expect(input).toHaveAccessibleDescription('Work only. Required.')
})

test('Checkbox and Switch toggle from the keyboard and skip disabled controls', async () => {
  const user = userEvent.setup()
  render(
    <>
      <Label>
        <Checkbox defaultChecked="indeterminate" />
        All
      </Label>
      <Switch disabled aria-label="Locked" />
      <Label>
        <Switch />
        Alerts
      </Label>
    </>,
  )
  const box = screen.getByRole('checkbox', { name: 'All' })
  expect(box).toBePartiallyChecked()
  await user.tab()
  await user.keyboard(' ')
  expect(box).toBeChecked()
  await user.tab()
  await user.keyboard(' ')
  expect(screen.getByRole('switch', { name: 'Alerts' })).toBeChecked()
  expect(screen.getByRole('switch', { name: 'Locked' })).not.toBeChecked()
  await axe()
})

test('RadioGroup selects a single option with arrows', async () => {
  const user = userEvent.setup()
  render(
    <RadioGroup aria-label="Cycle" defaultValue="a">
      <Label>
        <RadioGroupItem value="a" />
        Annual
      </Label>
      <Label>
        <RadioGroupItem value="m" />
        Monthly
      </Label>
    </RadioGroup>,
  )
  await user.tab()
  await user.keyboard('{ArrowRight>}')
  await waitFor(() => expect(screen.getByRole('radio', { name: 'Monthly' })).toBeChecked())
  await user.keyboard('{/ArrowRight}')
  expect(screen.getByRole('radio', { name: 'Annual' })).not.toBeChecked()
  await axe()
})

test('Select trigger receives Field label and reflects selection', async () => {
  const user = userEvent.setup()
  render(
    <Field label="City">
      <Select placeholder="Choose">
        <SelectItem value="bath">Bath</SelectItem>
      </Select>
    </Field>,
  )
  const trigger = screen.getByRole('combobox', { name: 'City' })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await axe()
  await user.click(trigger)
  await user.click(await screen.findByRole('option', { name: 'Bath' }))
  expect(trigger).toHaveTextContent('Bath')
})

test('Tabs move focus and switch panels with arrow keys', async () => {
  const user = userEvent.setup()
  render(
    <Tabs defaultValue="a">
      <TabsList aria-label="Invoices">
        <TabsTrigger value="a">Open</TabsTrigger>
        <TabsTrigger value="b">Paid</TabsTrigger>
      </TabsList>
      <TabsContent value="a">Two due</TabsContent>
      <TabsContent value="b">One paid</TabsContent>
    </Tabs>,
  )
  await user.tab()
  await user.keyboard('{ArrowRight}')
  await waitFor(() =>
    expect(screen.getByRole('tab', { selected: true, name: 'Paid' })).toHaveFocus(),
  )
  expect(screen.getByRole('tabpanel', { name: 'Paid' })).toHaveTextContent('One paid')
  await axe()
})

test('Dialog has a description and restores focus on Escape and close', async () => {
  const user = userEvent.setup()
  render(
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Contact</DialogTitle>
        <DialogDescription>Change details</DialogDescription>
        <DialogClose>Close</DialogClose>
      </DialogContent>
    </Dialog>,
  )
  const trigger = screen.getByRole('button')
  await user.click(trigger)
  const dialog = screen.getByRole('dialog', { name: 'Contact' })
  expect(dialog).toHaveAccessibleDescription('Change details')
  await axe(dialog)
  await user.keyboard('{Escape}')
  await waitFor(() => expect(trigger).toHaveFocus())
  await user.click(trigger)
  await user.click(screen.getByRole('button', { name: 'Close' }))
  expect(screen.queryByRole('dialog')).toBeNull()
})

function confirmation(onConfirm: () => Promise<void>) {
  return (
    <ConfirmDialog
      trigger={<Button>Remove</Button>}
      title="Delete record?"
      description="Permanent removal"
      confirmLabel="Delete"
      variant="destructive"
      onConfirm={onConfirm}
    />
  )
}
test('ConfirmDialog focuses Cancel and prevents repeats and dismissal while pending', async () => {
  const user = userEvent.setup()
  let finish!: () => void
  const submit = vi.fn(
    () =>
      new Promise<void>((resolve) => {
        finish = resolve
      }),
  )
  render(confirmation(submit))
  const trigger = screen.getByRole('button')
  await user.click(trigger)
  const cancel = screen.getByRole('button', { name: 'Cancel' })
  expect(cancel).toHaveFocus()
  await axe(screen.getByRole('dialog'))
  await user.click(cancel)
  expect(submit).not.toHaveBeenCalled()
  await user.click(trigger)
  const button = screen.getByRole('button', { name: 'Delete' })
  await user.click(button)
  expect(button).toBeDisabled()
  expect(button).toHaveAttribute('aria-busy', 'true')
  await user.click(button)
  await user.keyboard('{Escape}')
  expect(screen.getByRole('dialog')).toBeVisible()
  expect(submit).toHaveBeenCalledTimes(1)
  finish()
  await waitFor(() => expect(trigger).toHaveFocus())
})

test('ConfirmDialog announces rejection and allows retry', async () => {
  const user = userEvent.setup()
  const submit = vi.fn().mockRejectedValueOnce(new Error()).mockResolvedValueOnce(undefined)
  render(confirmation(submit))
  await user.click(screen.getByRole('button'))
  const confirm = screen.getByRole('button', { name: 'Delete' })
  await user.click(confirm)
  expect(await screen.findByRole('alert')).toHaveTextContent('try again')
  await user.click(confirm)
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(submit).toHaveBeenCalledTimes(2)
})

test('Alert reserves urgent announcements for destructive messages', async () => {
  render(
    <>
      <Alert>Updated</Alert>
      <Alert variant="destructive">Failed</Alert>
    </>,
  )
  expect(screen.getByRole('status')).toHaveTextContent('Updated')
  expect(screen.getByRole('alert')).toHaveTextContent('Failed')
  await axe()
})

test('Table exposes native caption, column and row headers', async () => {
  render(
    <Table>
      <TableCaption>Accounts</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Acme</TableHead>
          <TableCell>Paid</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  )
  expect(screen.getByRole('table', { name: 'Accounts' })).toBeInstanceOf(HTMLTableElement)
  expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute('scope', 'col')
  expect(screen.getByRole('rowheader')).toHaveTextContent('Acme')
  expect(screen.getByRole('cell')).toHaveTextContent('Paid')
  await axe()
})

test('Toast renders in the viewport and dismisses manually', async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(
    <ToastProvider duration={Infinity}>
      <Toast defaultOpen onOpenChange={change}>
        <ToastTitle>Saved</ToastTitle>
        <ToastClose>Dismiss</ToastClose>
      </Toast>
      <ToastViewport />
    </ToastProvider>,
  )
  const dismiss = await screen.findByRole('button', { name: 'Dismiss' })
  expect(screen.getByRole('region')).toHaveTextContent('Saved')
  await axe()
  await user.click(dismiss)
  expect(change).toHaveBeenCalledWith(false)
  expect(dismiss).not.toBeInTheDocument()
})

test('Page and empty headings, decorative icon and metric direction remain meaningful', async () => {
  render(
    <main>
      <PageHeader title="Invoices" />
      <StatCard label="Balance" value="£90" trend="down" delta="10%" />
      <EmptyState
        title="No invoices"
        icon={<svg aria-label="File" />}
        action={<Button>Add invoice</Button>}
      />
    </main>,
  )
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Invoices')
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('No invoices')
  expect(screen.queryByLabelText('File')?.parentElement).toHaveAttribute('aria-hidden', 'true')
  expect(screen.getByRole('definition')).toHaveTextContent('£90')
  expect(screen.getByText('Down 10%')).toBeVisible()
  await axe()
})

test('ConfirmDialog respects controlled open and loading props for synchronous actions', async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const submit = vi.fn()
  function dialog(loading: boolean) {
    return (
      <ConfirmDialog
        open
        loading={loading}
        onOpenChange={change}
        trigger={<Button>Publish</Button>}
        title="Publish now?"
        description="Everyone can view the page."
        confirmLabel="Publish page"
        onConfirm={submit}
      />
    )
  }
  const { rerender } = render(dialog(true))
  expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
  await user.click(screen.getByRole('button', { name: /Publish page/ }))
  expect(submit).not.toHaveBeenCalled()
  expect(change).not.toHaveBeenCalled()
  rerender(dialog(false))
  await user.click(screen.getByRole('button', { name: 'Publish page' }))
  expect(submit).toHaveBeenCalledOnce()
  expect(change).toHaveBeenCalledWith(false)
  expect(screen.getByRole('dialog')).toBeVisible()
})

test('StatCard includes zero values and distinguishes a flat trend from a missing comparison', () => {
  const { rerender } = render(<StatCard label="Orders" value={0} delta={0} trend="flat" />)
  expect(screen.getByRole('definition')).toHaveTextContent('0')
  expect(screen.getByText('Unchanged 0')).toBeVisible()
  rerender(<StatCard label="Orders" value={0} />)
  expect(screen.queryByText(/Unchanged/)).toBeNull()
})

test('CardHeading keeps its level, hides its icon and shows a count of zero', async () => {
  render(<CardHeading title="Home" level={2} icon={<svg data-testid="icon" />} count={0} />)
  expect(screen.getByRole('heading', { level: 2, name: 'Home' })).toBeInTheDocument()
  expect(screen.getByTestId('icon').closest('[aria-hidden="true"]')).not.toBeNull()
  expect(screen.getByText('0')).toBeInTheDocument()
  await axe()
})

test('AttentionBanner styles the link it is given', async () => {
  render(<AttentionBanner title="2 need you" action={<a href="#review">Review 2</a>} />)
  const link = screen.getByRole('link', { name: 'Review 2' })
  expect(link).toHaveAttribute('href', '#review')
  expect(link).toHaveClass('pds-button')
  await axe()
})

test('FilterGroup marks one option as pressed and reports a choice', async () => {
  const user = userEvent.setup()
  const choose = vi.fn()
  render(
    <FilterGroup
      label="Status"
      value="all"
      onValueChange={choose}
      options={[
        { value: 'all', label: 'All', count: 2 },
        { value: 'open', label: 'Open', count: 0 },
      ]}
    />,
  )
  expect(screen.getByRole('group', { name: 'Status' })).toBeInTheDocument()
  expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('All')
  await user.click(screen.getByRole('button', { name: /Open/ }))
  expect(choose).toHaveBeenCalledExactlyOnceWith('open')
  await axe()
})

test('Agenda shows the date it was given in any time zone, and picks out today', async () => {
  render(
    <Agenda>
      <AgendaDay date="2026-12-31" today locale="en-GB">
        <AgendaEvent title="Party" note="20:00" />
      </AgendaDay>
      <AgendaDay date="2027-01-01" locale="en-GB">
        <AgendaEvent title="Walk" />
      </AgendaDay>
    </Agenda>,
  )
  expect(screen.getByText('31').parentElement).toHaveTextContent('Today31Dec')
  expect(screen.getByText('1').parentElement).toHaveTextContent('Fri1Jan')
  await axe()
})

test('ScrollArea can be named and reached from the keyboard', async () => {
  const user = userEvent.setup()
  render(
    <Card size="lg">
      <ScrollArea label="Log">Lines</ScrollArea>
    </Card>,
  )
  await user.tab()
  expect(screen.getByRole('region', { name: 'Log' })).toHaveFocus()
  await axe()
})

test('SideNav names its places, marks the current one and keeps names when folded', async () => {
  const nav = (collapsed: boolean) => (
    <SideNav
      label="Main"
      collapsed={collapsed}
      footer={<SideNavLink href="#s" icon={<svg />} label="Settings" />}
    >
      <SideNavSection title="Pages">
        <SideNavLink href="#h" icon={<svg />} label="Home" current count={0} />
        <SideNavLink href="#t" icon={<svg />} label="Tasks" count={4} countLabel="4 due" />
      </SideNavSection>
    </SideNav>
  )
  const { rerender } = render(nav(false))
  expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent(/^Home$/)
  expect(screen.getByRole('link', { name: 'Tasks 4 due' })).toBeInTheDocument()
  rerender(nav(true))
  expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('title', 'Settings')
  await axe()
})

test('BottomNav mixes links with a button for the rest', async () => {
  const user = userEvent.setup()
  const more = vi.fn()
  render(
    <BottomNav label="Main">
      <BottomNavLink href="#h" icon={<svg />} label="Home" current />
      <BottomNavButton icon={<svg />} label="More" onClick={more} />
    </BottomNav>,
  )
  expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  await user.click(screen.getByRole('button', { name: 'More' }))
  expect(more).toHaveBeenCalledOnce()
  await axe()
})

test('BottomNav keeps the whole name of a place whose label is cut short', async () => {
  const name = 'Household jobs for the whole family this week'
  render(
    <BottomNav label="Main">
      <BottomNavLink href="#j" icon={<svg />} label={name} current />
      <BottomNavButton icon={<svg />} label="More places" />
    </BottomNav>,
  )
  expect(screen.getByRole('link', { name })).toHaveAttribute('aria-current', 'page')
  for (const label of [name, 'More places']) {
    expect(screen.getByText(label)).toHaveClass('pds-bottom-nav-label')
  }
  await axe()
})

test('SegmentedControl in a Toolbar presses one view and reports a choice', async () => {
  const user = userEvent.setup()
  const choose = vi.fn()
  render(
    <Toolbar label="Tasks">
      <SegmentedControl
        label="View"
        value="list"
        onValueChange={choose}
        options={[
          { value: 'list', label: 'List' },
          { value: 'board', label: 'Board' },
        ]}
      />
    </Toolbar>,
  )
  expect(screen.getByRole('group', { name: 'Tasks' })).toBeInTheDocument()
  expect(screen.getByRole('button', { pressed: true })).toHaveTextContent('List')
  await user.click(screen.getByRole('button', { name: 'Board' }))
  expect(choose).toHaveBeenCalledExactlyOnceWith('board')
  await axe()
})

test('ListRow marks the open row, and DetailPanel is named by its title and closes', async () => {
  const user = userEvent.setup()
  const close = vi.fn()
  render(
    <>
      <ListRow href="#a" title="Review" meta="10:42" description="Three options" current />
      <DetailPanel title="Review" onClose={close}>
        Details
      </DetailPanel>
    </>,
  )
  expect(screen.getByRole('link', { name: /Review/ })).toHaveAttribute('aria-current', 'true')
  expect(screen.getByRole('complementary', { name: 'Review' })).toHaveTextContent('Details')
  await user.click(screen.getByRole('button', { name: 'Close' }))
  expect(close).toHaveBeenCalledOnce()
  await axe()
})
