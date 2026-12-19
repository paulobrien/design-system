import type { ReactNode } from 'react'
import { Card, type CardProps } from '../../components/card/card.js'
import { cn } from '../../internal/cn.js'

export type StatCardProps = Omit<CardProps, 'children'> & {
  label: ReactNode
  value: ReactNode
  delta?: ReactNode
  trend?: 'up' | 'down' | 'flat'
  variant?: 'default' | 'emphasis' | 'attention'
}
const directions = { up: 'Up', down: 'Down', flat: 'Unchanged' }

export function StatCard({
  label,
  value,
  delta,
  trend,
  variant = 'default',
  className,
  ...props
}: StatCardProps) {
  return (
    <Card {...props} className={cn('pds-stat-card', 'pds-stat-' + variant, className)}>
      <dl>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </dl>
      {(trend || delta != null) && (
        <div>
          {trend && directions[trend]}
          {trend && delta != null && ' '}
          {delta}
        </div>
      )}
    </Card>
  )
}
