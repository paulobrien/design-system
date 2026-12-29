# Component index · 0.1.0

Import named exports from `@paul/ui`. Styled elements accept className and React 19 refs. Use the corresponding Props types or React.ComponentProps for Radix aliases.

## Quick reference

Use the same named import syntax for every entry. The import column includes the companion exports for each family.

| Import from `@paul/ui`                                                                                         | Purpose                                                 |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `import { Button } from '@paul/ui'`                                                                            | Run a labelled action with optional loading feedback.   |
| `import { IconButton } from '@paul/ui'`                                                                        | Run a named action in a compact icon target.            |
| `import { Input } from '@paul/ui'`                                                                             | Capture one line of text or a native typed value.       |
| `import { Textarea } from '@paul/ui'`                                                                          | Capture multiline text.                                 |
| `import { Field } from '@paul/ui'`                                                                             | Connect one control to its label, hint and error.       |
| `import { Label } from '@paul/ui'`                                                                             | Give a standalone control a visible name.               |
| `import { Select, SelectItem } from '@paul/ui'`                                                                | Choose one item from a listbox.                         |
| `import { Checkbox } from '@paul/ui'`                                                                          | Toggle a choice or represent mixed selection.           |
| `import { Switch } from '@paul/ui'`                                                                            | Toggle an immediate on/off preference.                  |
| `import { RadioGroup, RadioGroupItem } from '@paul/ui'`                                                        | Choose one of several visible options.                  |
| `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@paul/ui'`             | Group related content and actions on a surface.         |
| `import { Badge } from '@paul/ui'`                                                                             | Show a short category or status.                        |
| `import { IconTile } from '@paul/ui'`                                                                          | Show a decorative icon beside the name of a group.      |
| `import { ScrollArea } from '@paul/ui'`                                                                        | Scroll content that has a set size.                     |
| `import { Separator } from '@paul/ui'`                                                                         | Divide adjacent groups.                                 |
| `import { Table, TableCaption, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@paul/ui'`       | Present comparable data with native table semantics.    |
| `import { Tabs, TabsList, TabsTrigger, TabsContent } from '@paul/ui'`                                          | Switch between related panels.                          |
| `import { Alert } from '@paul/ui'`                                                                             | Announce a persistent status or error.                  |
| `import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@paul/ui'` | Bring a focused task into a modal.                      |
| `import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@paul/ui'`          | Offer a keyboard-accessible action menu.                |
| `import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from '@paul/ui'`                                     | Choose one of a few options in a menu, with a tick.     |
| `import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@paul/ui'`                          | Add supplemental hover and focus hints.                 |
| `import { Spinner } from '@paul/ui'`                                                                           | Announce an operation in progress.                      |
| `import { Skeleton } from '@paul/ui'`                                                                          | Reserve space while content loads.                      |
| `import { ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription, ToastClose } from '@paul/ui'`     | Announce a brief outcome with dismissal.                |
| `import { PageHeader } from '@paul/ui'`                                                                        | Introduce a page and group its actions.                 |
| `import { EmptyState } from '@paul/ui'`                                                                        | Explain missing results and offer a next step.          |
| `import { ConfirmDialog } from '@paul/ui'`                                                                     | Ask for confirmation and handle a pending action.       |
| `import { StatCard } from '@paul/ui'`                                                                          | Present a labelled metric and optional text comparison. |
| `import { CardHeading } from '@paul/ui'`                                                                       | Title a card with an optional icon and count.           |
| `import { AttentionBanner } from '@paul/ui'`                                                                   | Sum up what needs someone, with one action.             |
| `import { FilterGroup } from '@paul/ui'`                                                                       | Narrow content that stays on the page.                  |
| `import { Agenda, AgendaDay, AgendaEvent } from '@paul/ui'`                                                    | List events by day.                                     |
| `import { SideNav, SideNavSection, SideNavLink } from '@paul/ui'`                                              | Move between the pages of an application.               |
| `import { BottomNav, BottomNavLink, BottomNavButton } from '@paul/ui'`                                         | Move between the main places on a phone.                |
| `import { SegmentedControl } from '@paul/ui'`                                                                  | Switch between views of the same things.                |
| `import { ListRow } from '@paul/ui'`                                                                           | Open one thing of a list beside it.                     |
| `import { DetailPanel } from '@paul/ui'`                                                                       | Show the details of one thing beside its list.          |
| `import { Toolbar } from '@paul/ui'`                                                                           | Hold a row of controls at the top of a page or pane.    |

## Patterns

```tsx
import { Button, PageHeader, EmptyState, ConfirmDialog, StatCard } from '@paul/ui'

export function Drafts({ create, clear }: { create: () => void; clear: () => Promise<void> }) {
  return (
    <main>
      <PageHeader
        title="Drafts"
        description="Work in progress"
        actions={<Button onClick={create}>New draft</Button>}
      />
      <StatCard label="Archived" value="12" trend="up" delta="2 this week" variant="emphasis" />
      <EmptyState title="No active drafts" description="Create a draft to begin." />
      <ConfirmDialog
        trigger={<Button variant="outline">Clear archive</Button>}
        title="Clear archive?"
        description="All archived drafts will be permanently deleted."
        variant="destructive"
        confirmLabel="Clear archive"
        onConfirm={clear}
      />
    </main>
  )
}
```

- PageHeader renders a header with an h1. Supply `title` and optional `description` and `actions`.
- EmptyState renders an h2 for `title`. Add a decorative `icon`, `description` and `action` as needed.
- StatCard groups `label` and `value` in a description list. Optional `trend` (up, down or flat) adds visible direction text before `delta`. Use `variant` default, emphasis or attention for the three panel roles.
- ConfirmDialog requires a focusable `trigger`, `title`, `description`, `confirmLabel` and `onConfirm`. Use primary (default) or destructive for `variant`. Cancel receives initial focus and accepts a custom `cancelLabel`. Return a promise to lock dismissal and repeat activation until completion. Success requests closure. Throw or reject to show a retry alert with optional `errorMessage`. Use `loading` to block actions during external work. Use `defaultOpen` or control `open` with `onOpenChange`. The optional `container`, ref and className apply to the portalled dialog content.

See [recipes](recipes.md) for complete screen examples.

## Button and ButtonProps

Use for actions. The default type is button. Set type="submit" explicitly for forms.

- `variant` accepts primary (default), secondary, outline, ghost or destructive.
- `size` accepts sm, md (default) or lg.
- `loading` shows a loader, sets aria-busy and disables activation. Native disabled also works independently.
- Place decorative Lucide icons before or after the label as children. Install lucide-react directly in apps importing its icons. Give icon-only actions an aria-label.

## Input and InputProps

Use for single-line native inputs. Type defaults to text. Examples include email, search, password, number and date. Native size retains its HTML meaning. The control uses standard height.

`invalid` sets aria-invalid and takes precedence over a supplied aria-invalid. Use disabled for unavailable fields and readOnly for selectable fixed values. The application provides labels, descriptions and validation.

```tsx
import { Button, Input } from '@paul/ui'
import { useId } from 'react'

export function ContactForm({ error, saving }: { error?: string; saving: boolean }) {
  const id = useId()
  return (
    <form action="/contact" method="post">
      <label>
        Email
        <Input
          name="email"
          type="email"
          required
          invalid={Boolean(error)}
          aria-describedby={error ? id : undefined}
        />
      </label>
      {error && <p id={id}>{error}</p>}
      <Button type="submit" loading={saving}>
        {saving ? 'Saving contact' : 'Save contact'}
      </Button>
    </form>
  )
}
```

## IconButton

Use Button sizes, variants and loading behaviour. Supply a meaningful `aria-label` (required) and hide the decorative icon. Loading replaces the icon.

```tsx
<IconButton aria-label="Add customer" variant="outline">
  <Plus aria-hidden />
</IconButton>
```

Set `pressed` on a button that turns something on and off. It sets `aria-pressed`, and a thicker border shows it without relying on colour. Leave `pressed` out for a button that only acts. The name stays the same in both states, because "Show as list, pressed" would say the opposite of what is shown. If the name has to change, leave `pressed` out instead.

```tsx
<IconButton
  aria-label="Show as cards"
  variant="ghost"
  pressed={cards}
  onClick={() => setCards(!cards)}
>
  <LayoutGrid aria-hidden />
</IconButton>
```

Button and IconButton also look unavailable with `aria-disabled`, which leaves them in the tab order. Ignore the press in the application. Use it where `disabled` would lose focus, as in the [reorder recipe](recipes.md#reorder-show-and-hide).

## Field, Label, Textarea and Select

Give Field a visible `label` and one direct Input, Textarea or Select child. It preserves the child's ID and existing `aria-describedby` references. The optional `description` and `error` are added to the accessible description. A nonempty error sets `aria-invalid`. Use Label with `htmlFor` for standalone controls.

Textarea takes native props, defaults to four rows and supports `invalid` like Input. Select wraps a Radix trigger and listbox. Give each SelectItem a unique nonempty string value. Use `defaultValue` or control selection with `value` and `onValueChange`. Put the form `name`, trigger ref, `disabled`, `required`, `placeholder` or `invalid` on Select.

```tsx
<>
  <Field label="Delivery" description="Choose where to send receipts" error={error}>
    <Select name="delivery" placeholder="Choose a method">
      <SelectItem value="email">Email</SelectItem>
      <SelectItem value="post" disabled>
        Post
      </SelectItem>
    </Select>
  </Field>
  <Field label="Instructions">
    <Textarea name="instructions" rows={3} />
  </Field>
</>
```

## Checkbox, Switch and RadioGroup

Checkbox and Switch support `checked`, `defaultChecked`, `onCheckedChange` and `disabled`. Checkbox also accepts `"indeterminate"`. Use Switch for an immediate on/off setting. Name the RadioGroup, label each RadioGroupItem and use a string `value` per choice. Control the group like Select.

```tsx
<>
  <Label>
    <Checkbox name="receipt" /> Send a receipt
  </Label>
  <Label>
    <Switch defaultChecked /> Email reminders
  </Label>
  <RadioGroup name="cycle" aria-label="Billing cycle" defaultValue="month">
    <Label>
      <RadioGroupItem value="month" /> Monthly
    </Label>
    <Label>
      <RadioGroupItem value="year" /> Annual
    </Label>
  </RadioGroup>
</>
```

## Card, Badge and Separator

Compose Card with CardHeader, CardTitle (h3), CardDescription, CardContent and CardFooter as needed. Use Badge for short text. Separator is decorative and horizontal by default. Set `decorative={false}` for a meaningful boundary or `orientation="vertical"` in a flex row.

```tsx
<Card>
  <CardHeader>
    <CardTitle>Billing</CardTitle>
    <CardDescription>December statement</CardDescription>
  </CardHeader>
  <CardContent>
    <Badge variant="success">Paid</Badge>
  </CardContent>
  <Separator />
  <CardFooter>
    <Button variant="outline">Download receipt</Button>
  </CardFooter>
</Card>
```

Card accepts `size="lg"` for lists and mixed content. Badge also accepts the category variants `teal`, `violet`, `pink` and `neutral`, which name a group and never a status.

## IconTile and ScrollArea

IconTile takes one Lucide icon and a category `variant`. It is hidden from assistive technology, so put its meaning in words beside it. ScrollArea needs a `label` and a size from className or style. The keyboard can focus it to scroll.

```tsx
<>
  <IconTile variant="teal">
    <House />
  </IconTile>
  <ScrollArea label="Delivery log" style={{ maxHeight: '12rem' }}>
    {log}
  </ScrollArea>
</>
```

## CardHeading, AttentionBanner, FilterGroup and Agenda

CardHeading takes a `title`, `level` 2 to 4 (default 3), and optional `icon`, `count` and `variant`. AttentionBanner takes one link or button as `action` and styles it. FilterGroup is controlled with `value` and `onValueChange`. The application filters the content.

Give Agenda its days in order. AgendaDay takes a `date` such as `2026-12-31` and shows it as given in any time zone. The application decides which day is `today`. The `note` of an AgendaEvent must say what its colour stands for. Set `locale` and `todayLabel` for other languages.

```tsx
<>
  <AttentionBanner
    icon={<Bell />}
    title="3 invoices need approval"
    action={<a href="/review">Review 3</a>}
  />
  <FilterGroup
    label="Status"
    value={status}
    onValueChange={setStatus}
    options={[
      { value: 'all', label: 'All', count: 12 },
      { value: 'open', label: 'Open', count: 9 },
    ]}
  />
  <Card size="lg">
    <CardHeading title="Coming up" icon={<CalendarDays />} variant="violet" />
    <Agenda>
      <AgendaDay date="2026-06-18" today>
        <AgendaEvent title="Pricing review" note="14:00 · Work" variant="violet" />
      </AgendaDay>
    </Agenda>
  </Card>
</>
```

## Navigation and working beside a list

SideNav needs a `label`. Give it `header`, `footer` and `collapsed` as needed, and remember in the application whether it is folded. SideNavLink takes an `icon`, a `label`, `current`, and a `count` with a `countLabel` that says what is counted. Use `pds-side-nav-brand`, `pds-side-nav-search` and `pds-side-nav-button` inside `header`. Put the words of the search button in a `span`, so that long ones are cut short instead of wrapping, and give it an `aria-label` only while the bar is folded. On a phone, below 48rem, show BottomNav with three to five places instead, and put the rest behind a BottomNavButton.

BottomNav keeps each `label` on one line and cuts a long one short, such as a name that somebody chose. Assistive technology still reads all of it, so pass the full name. BottomNav has no counts.

SegmentedControl is controlled like FilterGroup and takes an `icon` for each option. Give ListRow a `title`, and `icon`, `meta`, `description` and `current` as needed. DetailPanel takes a `title` and `onClose`. On a narrow screen, show it in a Dialog instead. Toolbar needs a `label`.

```tsx
<>
  <SideNav label="Main">
    <SideNavSection title="Pages">
      <SideNavLink
        href="/tasks"
        icon={<ListChecks />}
        label="Tasks"
        count={4}
        countLabel="4 due"
        current
      />
    </SideNavSection>
  </SideNav>
  <PageHeader size="compact" title="Tasks" description="11 open" />
  <Toolbar label="Tasks">
    <SegmentedControl
      label="View"
      value={view}
      onValueChange={setView}
      options={[
        { value: 'list', label: 'List' },
        { value: 'board', label: 'Board' },
      ]}
    />
  </Toolbar>
  <ListRow href="#outline" title="Send the outline" meta="Today" current />
  <DetailPanel title="Send the outline" onClose={close}>
    {details}
  </DetailPanel>
</>
```

## Table

Use native table attributes including `scope`, `colSpan` and `rowSpan`. Put TableCaption first and provide a scroll container in the application for wide data.

```tsx
<Table>
  <TableCaption>Open invoices</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">Number</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>1042</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Tabs

Name TabsList and match each TabsTrigger to TabsContent by value. Use `defaultValue` or `value` with `onValueChange`. Arrow keys follow the group's orientation.

```tsx
<Tabs defaultValue="open">
  <TabsList aria-label="Invoices">
    <TabsTrigger value="open">Open</TabsTrigger>
    <TabsTrigger value="paid">Paid</TabsTrigger>
  </TabsList>
  <TabsContent value="open">Two due</TabsContent>
  <TabsContent value="paid">None paid</TabsContent>
</Tabs>
```

## Alert, Spinner and Skeleton

Alert and Badge share `variant` values of default, info, success, warning and destructive. Alert uses a polite status except for destructive messages, which use the alert role. Pair colour with descriptive text. Spinner announces its `label` (default Loading) and accepts a numeric icon size. Skeleton is static and hidden from assistive technology. Set its dimensions with className or style.

```tsx
<>
  <Alert variant="warning">Your payment is due tomorrow.</Alert>
  <Spinner label="Loading invoices" size={24} />
  <Skeleton style={{ width: '60%' }} />
</>
```

## Dialog, DropdownMenu and Tooltip

Use `asChild` with one focusable trigger. Roots support `open`, `defaultOpen` and `onOpenChange`. Content portals default to the document body. For locally themed surfaces pass the themed element as `container` to DialogContent, DropdownMenuContent, TooltipContent or Select.

Give Dialog a title, description and visible close action. If omitting the description set `aria-describedby={undefined}` on DialogContent. Use DropdownMenuItem's `onSelect` for keyboard and pointer activation. For a choice, put DropdownMenuRadioItems in a DropdownMenuRadioGroup with an `aria-label`, `value` and `onValueChange`. The current one has a tick and `aria-checked`. Wrap tooltips in a shared TooltipProvider and keep essential instructions visible.

```tsx
<>
  <Dialog>
    <DialogTrigger asChild>
      <Button>Review changes</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogTitle>Review changes</DialogTitle>
      <DialogDescription>Receipts will go to the new address.</DialogDescription>
      <DialogClose asChild>
        <Button>Back to editing</Button>
      </DialogClose>
    </DialogContent>
  </Dialog>
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button>Invoice actions</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem onSelect={duplicate}>Duplicate</DropdownMenuItem>
      <DropdownMenuItem disabled>Refund</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button>Sort invoices</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuRadioGroup aria-label="Sort by" value={sort} onValueChange={setSort}>
        <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="balance">Balance</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <Button>Archive</Button>
      </TooltipTrigger>
      <TooltipContent>Move to archived contacts</TooltipContent>
    </Tooltip>
  </TooltipProvider>
</>
```

## Toast

Mount one ToastProvider and ToastViewport per application. Render Toast on completion of an action. Control it with ordinary React state. Radix handles dismissal, announcements and the F8 viewport shortcut. Use `duration` in milliseconds and keep critical errors visible in the page.

```tsx
import { useState } from 'react'
import {
  Button,
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@paul/ui'

export function ReceiptNotice() {
  const [open, setOpen] = useState(false)
  return (
    <ToastProvider duration={5000}>
      <Button onClick={() => setOpen(true)}>Show receipt status</Button>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>Receipt sent</ToastTitle>
        <ToastDescription>Check your inbox.</ToastDescription>
        <ToastClose asChild>
          <Button variant="ghost">Dismiss</Button>
        </ToastClose>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  )
}
```
