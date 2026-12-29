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

## Display mode

Shows one page to be seen from across a room. The navigation goes, and a named close button and Escape bring it back. The buttons fade when nobody is there. A mouse, a touch or a key brings them back, and so does keyboard focus.

- The first touch only shows the buttons. They cannot be pressed until it is over.
- Focus goes to the page's heading on the way in, so that a stray Enter does not close it, and back to the button that opened it on the way out.
- `size="lg"` makes the buttons at least 44px in both themes.
- Full screen is an extra. An iPhone has none, and the browser only allows it after a press. Escape leaves full screen first, and a second press closes display mode.

The application decides whether display mode has an address, whether the screen stays awake, how the content fills the room and what to show if that content is gone.

```tsx
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { Maximize, Minimize, X } from 'lucide-react'
import { Button, IconButton, PageHeader } from '@paul/ui'

/** How long the buttons stay after the last sign of somebody. */
const SHOWN_MS = 4000
/** Longer than a tap, so that the one that shows a button cannot also press it. */
const TAP_MS = 400
const SIGNS = ['pointerdown', 'pointermove', 'keydown', 'wheel'] as const

function useSomebodyHere() {
  const [here, setHere] = useState(true)
  useEffect(() => {
    let showing: ReturnType<typeof setTimeout> | undefined
    let hiding: ReturnType<typeof setTimeout> | undefined
    const onSign = (event?: Event) => {
      clearTimeout(showing)
      clearTimeout(hiding)
      const isTouch = event instanceof PointerEvent && event.pointerType !== 'mouse'
      showing = setTimeout(() => setHere(true), isTouch ? TAP_MS : 0)
      hiding = setTimeout(() => setHere(false), SHOWN_MS)
    }
    onSign()
    for (const sign of SIGNS) window.addEventListener(sign, onSign, { passive: true })
    return () => {
      clearTimeout(showing)
      clearTimeout(hiding)
      for (const sign of SIGNS) window.removeEventListener(sign, onSign)
    }
  }, [])
  return here
}

function onFullScreenChange(notify: () => void) {
  document.addEventListener('fullscreenchange', notify)
  return () => document.removeEventListener('fullscreenchange', notify)
}
const isFullScreen = () => Boolean(document.fullscreenElement)
const leaveFullScreen = () => {
  if (isFullScreen()) void document.exitFullscreen().catch(() => {})
}
const fillScreen = () => {
  void document.documentElement.requestFullscreen().catch(() => {})
}

function DisplayControls({ onClose }: { onClose: () => void }) {
  const here = useSomebodyHere()
  const full = useSyncExternalStore(onFullScreenChange, isFullScreen)
  useEffect(() => leaveFullScreen, [])
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // An open menu or dialog closes first.
      if (event.key !== 'Escape' || event.defaultPrevented) return
      if (document.querySelector('dialog[open], :popover-open')) return
      onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])
  // Out of sight, they leave what is under them to be pressed.
  const hidden =
    'pointer-events-none opacity-0 has-[:focus-visible]:pointer-events-auto has-[:focus-visible]:opacity-100'
  return (
    <div
      className={`fixed top-2 right-2 z-10 flex gap-2 transition-opacity duration-(--pds-motion-normal) ${here ? '' : hidden}`}
    >
      {document.fullscreenEnabled && (
        <IconButton
          size="lg"
          variant="outline"
          aria-label={full ? 'Leave full screen' : 'Fill the screen'}
          onClick={full ? leaveFullScreen : fillScreen}
        >
          {full ? <Minimize aria-hidden /> : <Maximize aria-hidden />}
        </IconButton>
      )}
      <IconButton size="lg" variant="outline" aria-label="Close display mode" onClick={onClose}>
        <X aria-hidden />
      </IconButton>
    </div>
  )
}

export function DisplayPage({
  title,
  navigation,
  children,
}: {
  title: string
  navigation: ReactNode
  children: ReactNode
}) {
  const [onDisplay, setOnDisplay] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const wasOnDisplay = useRef(false)
  useEffect(() => {
    if (onDisplay === wasOnDisplay.current) return
    wasOnDisplay.current = onDisplay
    const next = onDisplay ? heading : opener
    next.current?.focus()
  }, [onDisplay])
  return (
    <>
      {!onDisplay && navigation}
      <main className="grid gap-6 p-4 md:p-8">
        {onDisplay ? (
          <div>
            <h1 ref={heading} tabIndex={-1} className="sr-only">
              {title}
            </h1>
            <DisplayControls onClose={() => setOnDisplay(false)} />
          </div>
        ) : (
          <PageHeader
            title={title}
            actions={
              <Button ref={opener} variant="outline" onClick={() => setOnDisplay(true)}>
                Display mode
              </Button>
            }
          />
        )}
        {children}
      </main>
    </>
  )
}
```

## Reorder, show and hide

Lets people arrange the places in their navigation. The same buttons work with a mouse, a finger, a keyboard and a screen reader. Dragging can be added to them, but not replace them.

- Every button names what it moves. A row of buttons that are all called Up says nothing.
- At the ends the buttons are `aria-disabled` instead of `disabled`. A disabled button loses focus, and people press the same one again and again. The application has to ignore the press.
- A status that is always on the page says where something went. It stays empty until something has moved.
- What is hidden stays in the list, where it can be shown again.
- Focus goes to the Add button when something is removed, because the button that removed it is gone.

The application saves the order. If that can fail, put the old one back and say so in an Alert.

```tsx
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react'
import { Button, ConfirmDialog, IconButton, Switch } from '@paul/ui'

type Place = { id: string; label: string; shown: boolean }

export function ArrangePlaces({
  places,
  onChange,
  onAdd,
}: {
  places: Place[]
  onChange: (places: Place[]) => void
  onAdd: () => void
}) {
  const [status, setStatus] = useState('')
  const add = useRef<HTMLButtonElement>(null)
  const removed = useRef<string | null>(null)
  useEffect(() => {
    if (removed.current === null || places.some(({ id }) => id === removed.current)) return
    removed.current = null
    // Somebody may have gone elsewhere by now.
    if (document.activeElement === document.body) add.current?.focus()
  }, [places])

  function move(index: number, by: 1 | -1) {
    const to = index + by
    const place = places[index]
    if (!place || to < 0 || to >= places.length) return
    const next = places.filter(({ id }) => id !== place.id)
    next.splice(to, 0, place)
    onChange(next)
    setStatus(`${place.label}: ${to + 1} of ${places.length}.`)
  }
  function show(id: string, shown: boolean) {
    onChange(places.map((place) => (place.id === id ? { ...place, shown } : place)))
  }
  function remove({ id, label }: Place) {
    removed.current = id
    onChange(places.filter((place) => place.id !== id))
    setStatus(`${label} removed.`)
  }

  return (
    <section aria-labelledby="arrange-places" className="grid gap-4">
      <h2 id="arrange-places">Navigation</h2>
      <ul className="grid gap-3">
        {places.map((place, index) => (
          <li key={place.id} className="flex items-center gap-2">
            <span className="min-w-0 flex-1 truncate">{place.label}</span>
            <Switch
              aria-label={`Show ${place.label} in the navigation`}
              checked={place.shown}
              onCheckedChange={(shown) => show(place.id, shown)}
            />
            <IconButton
              size="sm"
              variant="ghost"
              aria-label={`Move ${place.label} up`}
              aria-disabled={index === 0}
              onClick={() => move(index, -1)}
            >
              <ArrowUp aria-hidden />
            </IconButton>
            <IconButton
              size="sm"
              variant="ghost"
              aria-label={`Move ${place.label} down`}
              aria-disabled={index === places.length - 1}
              onClick={() => move(index, 1)}
            >
              <ArrowDown aria-hidden />
            </IconButton>
            <ConfirmDialog
              trigger={
                <IconButton size="sm" variant="ghost" aria-label={`Remove ${place.label}`}>
                  <Trash2 aria-hidden />
                </IconButton>
              }
              title={`Remove ${place.label}?`}
              description="It goes from the navigation. What it shows is kept."
              confirmLabel="Remove place"
              variant="destructive"
              onConfirm={() => remove(place)}
            />
          </li>
        ))}
      </ul>
      <p role="status" className="sr-only">
        {status}
      </p>
      <Button ref={add} variant="outline" className="justify-self-start" onClick={onAdd}>
        Add a place
      </Button>
    </section>
  )
}
```
