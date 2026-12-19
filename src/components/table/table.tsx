import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../internal/cn.js'

export type TableProps = ComponentPropsWithRef<'table'>

export function Table({ className, ...props }: TableProps) {
  return <table {...props} className={cn('pds-table', className)} />
}

export type TableHeaderProps = ComponentPropsWithRef<'thead'>

export function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead {...props} className={cn('pds-table-header', className)} />
}

export type TableBodyProps = ComponentPropsWithRef<'tbody'>

export function TableBody({ className, ...props }: TableBodyProps) {
  return <tbody {...props} className={cn('pds-table-body', className)} />
}

export type TableRowProps = ComponentPropsWithRef<'tr'>

export function TableRow({ className, ...props }: TableRowProps) {
  return <tr {...props} className={cn('pds-table-row', className)} />
}

export type TableHeadProps = ComponentPropsWithRef<'th'>

export function TableHead({ className, ...props }: TableHeadProps) {
  return <th {...props} className={cn('pds-table-head', className)} />
}

export type TableCellProps = ComponentPropsWithRef<'td'>

export function TableCell({ className, ...props }: TableCellProps) {
  return <td {...props} className={cn('pds-table-cell', className)} />
}

export type TableCaptionProps = ComponentPropsWithRef<'caption'>

export function TableCaption({ className, ...props }: TableCaptionProps) {
  return <caption {...props} className={cn('pds-table-caption', className)} />
}
