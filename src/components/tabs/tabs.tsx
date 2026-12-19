import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'
import * as R from '@radix-ui/react-tabs'

export const Tabs = R.Root

export type TabsProps = ComponentPropsWithRef<typeof Tabs>

export type TabsListProps = ComponentPropsWithRef<typeof R.List>

export function TabsList({ className, ...props }: TabsListProps) {
  return <R.List {...props} className={cn('pds-tabs-list', className)} />
}

export type TabsTriggerProps = ComponentPropsWithRef<typeof R.Trigger>

export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return <R.Trigger {...props} className={cn('pds-tabs-trigger', className)} />
}

export type TabsContentProps = ComponentPropsWithRef<typeof R.Content>

export function TabsContent({ className, ...props }: TabsContentProps) {
  return <R.Content {...props} className={cn('pds-tabs-content', className)} />
}
