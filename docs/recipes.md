# Screen recipes

Each example is a separate React 19 TSX module. Follow [Getting started](getting-started.md) once for styles and Tailwind v4 layout utilities. Set `data-theme="corporate"` on the document for dense work tools or `data-theme="fun"` for personal dashboards. Add `class="dark"` on that element for dark mode. The same markup works in all four combinations.

## Customer list and CRUD actions

Pass the application's create, edit and delete handlers. Refresh the rows after a successful mutation. Render loading and request failures separately so a failed query never looks like an empty list.

```tsx
import {
  PageHeader,
  Button,
  EmptyState,
  Table,
  TableCaption,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  Badge,
  ConfirmDialog,
} from '@paul/ui'

type Customer = { id: string; name: string; active: boolean }
export function Customers({
  rows,
  create,
  edit,
  remove,
}: {
  rows: Customer[]
  create: () => void
  edit: (row: Customer) => void
  remove: (id: string) => Promise<void>
}) {
  return (
    <main className="grid gap-6 p-4 md:p-8">
      <PageHeader
        title="Customers"
        description="Manage contact details and status."
        actions={rows.length > 0 && <Button onClick={create}>Add customer</Button>}
      />
      {rows.length === 0 ? (
        <EmptyState
          title="No customers yet"
          description="Add a customer to start tracking orders."
          action={<Button onClick={create}>Add customer</Button>}
        />
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableCaption>Customer accounts</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Customer</TableHead>
                <TableHead scope="col">Status</TableHead>
                <TableHead scope="col">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableHead scope="row">{row.name}</TableHead>
                  <TableCell>
                    <Badge variant={row.active ? 'success' : 'default'}>
                      {row.active ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        aria-label={`Edit ${row.name}`}
                        onClick={() => edit(row)}
                      >
                        Edit
                      </Button>
                      <ConfirmDialog
                        trigger={
                          <Button size="sm" variant="ghost" aria-label={`Delete ${row.name}`}>
                            Delete
                          </Button>
                        }
                        title={`Delete ${row.name}?`}
                        description="This permanently removes their account."
                        confirmLabel="Delete account"
                        variant="destructive"
                        onConfirm={() => remove(row.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </main>
  )
}
```

## Edit dialog form

Keep the form open on failure. Supply a save function that rejects on failure and validates the submitted values on the server.

```tsx
import { useState } from 'react'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  Button,
  Field,
  Input,
  Select,
  SelectItem,
  Alert,
} from '@paul/ui'

export function EditContact({
  email,
  plan,
  save,
}: {
  email: string
  plan: 'team' | 'solo'
  save: (values: FormData) => Promise<void>
}) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!busy) {
          setFailed(false)
          setOpen(next)
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline">Edit contact</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit contact</DialogTitle>
        <DialogDescription>Update the billing address and subscription.</DialogDescription>
        <form
          className="grid gap-4"
          onSubmit={async (event) => {
            event.preventDefault()
            if (busy) return
            const data = new FormData(event.currentTarget)
            setBusy(true)
            setFailed(false)
            try {
              await save(data)
              setOpen(false)
            } catch {
              setFailed(true)
            } finally {
              setBusy(false)
            }
          }}
        >
          <Field label="Billing email">
            <Input
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue={email}
              disabled={busy}
            />
          </Field>
          <Field label="Plan">
            <Select name="plan" defaultValue={plan} disabled={busy}>
              <SelectItem value="team">Team</SelectItem>
              <SelectItem value="solo">Individual</SelectItem>
            </Select>
          </Field>
          {failed && <Alert variant="destructive">Could not save. Try again.</Alert>}
          <div className="flex gap-2">
            <DialogClose asChild>
              <Button variant="outline" disabled={busy}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" loading={busy}>
              {busy ? 'Saving changes' : 'Save changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
```

## Confirm delete

Return the deletion promise so the dialog can block repeated submissions and announce failure. When the trigger disappears with a deleted row, move focus to the next useful page control in application code.

```tsx
import { Button, ConfirmDialog } from '@paul/ui'

export function DeleteDraft({ remove }: { remove: () => Promise<void> }) {
  return (
    <ConfirmDialog
      trigger={<Button variant="outline">Delete draft</Button>}
      title="Delete this draft?"
      description="You cannot recover the draft after deletion."
      variant="destructive"
      confirmLabel="Delete draft"
      errorMessage="Could not delete the draft. Try again."
      onConfirm={remove}
    />
  )
}
```

## Dashboard

Use formatted values, an unsigned magnitude and a comparison period. Fun makes panel tints more distinct. Corporate keeps the cards neutral.

```tsx
import { PageHeader, StatCard } from '@paul/ui'

export function Dashboard() {
  return (
    <main className="grid gap-6 p-4 md:p-8">
      <PageHeader title="Monthly overview" />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Revenue" value="£12,500" trend="up" delta="5% from May" />
        <StatCard label="Members" value="328" variant="emphasis" trend="flat" delta="since May" />
        <StatCard
          label="Refunds"
          value="£80"
          variant="attention"
          trend="down"
          delta="£20 from May"
        />
      </div>
    </main>
  )
}
```

## Toast on save

Use one provider and viewport per app. Move the pair to the root if other screens also send notifications.

```tsx
import { useState } from 'react'
import {
  Alert,
  Button,
  ToastProvider,
  Toast,
  ToastTitle,
  ToastClose,
  ToastViewport,
} from '@paul/ui'

export function SaveDraft({ save }: { save: () => Promise<void> }) {
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const busy = state === 'saving'
  return (
    <ToastProvider>
      <Button
        loading={busy}
        onClick={async () => {
          if (busy) return
          setState('saving')
          try {
            await save()
            setState('saved')
          } catch {
            setState('error')
          }
        }}
      >
        {busy ? 'Saving draft' : 'Save draft'}
      </Button>
      {state === 'error' && <Alert variant="destructive">Save failed. Try again.</Alert>}
      {state === 'saved' && (
        <Toast
          defaultOpen
          onOpenChange={(open) => {
            if (!open) setState('idle')
          }}
        >
          <ToastTitle>Draft saved</ToastTitle>
          <ToastClose asChild>
            <Button variant="ghost">Dismiss</Button>
          </ToastClose>
        </Toast>
      )}
      <ToastViewport />
    </ToastProvider>
  )
}
```

## Settings form

This example applies each preference immediately to application state. Persist the values in the parent.

```tsx
import { Label, RadioGroup, RadioGroupItem, Switch } from '@paul/ui'

export function Settings({
  alerts,
  cycle,
  onAlerts,
  onCycle,
}: {
  alerts: boolean
  cycle: string
  onAlerts: (value: boolean) => void
  onCycle: (value: string) => void
}) {
  return (
    <form className="grid gap-4" aria-label="Notification settings">
      <Label>
        <Switch name="alerts" checked={alerts} onCheckedChange={onAlerts} />
        Email summaries
      </Label>
      <RadioGroup
        aria-label="Summary frequency"
        name="cycle"
        value={cycle}
        onValueChange={onCycle}
        disabled={!alerts}
      >
        <Label>
          <RadioGroupItem value="daily" />
          Daily
        </Label>
        <Label>
          <RadioGroupItem value="weekly" />
          Weekly
        </Label>
      </RadioGroup>
    </form>
  )
}
```
