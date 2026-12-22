import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { CategoryVariant } from '../../components/badge/badge.js'
import { cn } from '../../internal/cn.js'

export type AgendaProps = ComponentPropsWithRef<'ol'>

/** Events by day. Give the days in order. */
export function Agenda({ className, ...props }: AgendaProps) {
  return <ol {...props} className={cn('pds-agenda', className)} />
}

export type AgendaDayProps = Omit<ComponentPropsWithRef<'li'>, 'title'> & {
  /** Such as 2026-12-31. */
  date: string
  /** Picks the day out. The application decides which day it is. */
  today?: boolean
  /** Shown in place of the weekday when it is today. */
  todayLabel?: string
  locale?: string
}

export function AgendaDay({
  date,
  today = false,
  todayLabel = 'Today',
  locale,
  className,
  children,
  ...props
}: AgendaDayProps) {
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString(locale, { ...options, timeZone: 'UTC' })
  return (
    <li {...props} className={cn('pds-agenda-day', className)}>
      <time dateTime={date} className="pds-date-tile" data-today={today || undefined}>
        <span>{today ? todayLabel : part({ weekday: 'short' })}</span>
        <strong>{part({ day: 'numeric' })}</strong>
        <span>{part({ month: 'short' })}</span>
      </time>
      <ul className="pds-agenda-events">{children}</ul>
    </li>
  )
}

export type AgendaEventProps = Omit<ComponentPropsWithRef<'li'>, 'children' | 'title'> & {
  title: ReactNode
  /** Such as its time and calendar. It must name what the colour stands for. */
  note?: ReactNode
  variant?: CategoryVariant
}

export function AgendaEvent({
  title,
  note,
  variant = 'neutral',
  className,
  ...props
}: AgendaEventProps) {
  return (
    <li {...props} className={cn('pds-agenda-event', 'pds-agenda-' + variant, className)}>
      <p className="pds-agenda-title">{title}</p>
      {note != null && <p className="pds-agenda-note">{note}</p>}
    </li>
  )
}
