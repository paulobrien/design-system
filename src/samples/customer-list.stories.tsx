import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import {
  BookOpen,
  ChartColumn,
  ChevronLeft,
  ChevronRight,
  Download,
  Landmark,
  LayoutDashboard,
  ReceiptText,
  Settings,
  Users,
} from 'lucide-react'
import { Button, Input } from '../index'
import './customer-list.css'

const meta = { title: 'Sample', render: () => <CustomerList /> } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
export const CorporateLight: Story = { parameters: { sampleTheme: 'corporate' } }
export const CorporateDark: Story = { parameters: { sampleTheme: 'corporate', dark: true } }
export const FunLight: Story = { parameters: { sampleTheme: 'fun' } }
export const FunDark: Story = { parameters: { sampleTheme: 'fun', dark: true } }

// Fictional June ledger. Each open account has one unpaid invoice.
type Customer = [
  company: string,
  city: string,
  contact: string,
  invoice: string,
  balance: number,
  overdue?: boolean,
]
const customers: Customer[] = [
  ['Alder & Finch Ltd', 'Bristol', 'Hannah Price', '17 Jun 2026', 3240],
  ['Barton Joinery', 'Sheffield', 'Tom Whitaker', '15 Jun 2026', 0],
  ['Calder Printworks', 'Leeds', 'Aisha Hussain', '04 May 2026', 1875.5, true],
  ['Dovetail Kitchens', 'Bath', 'Beth Morgan', '12 Jun 2026', 960],
  ['Easton Electrical Ltd', 'Cardiff', 'Rhys Evans', '09 Jun 2026', 0],
  ['Firth Marine Services', 'Dundee', 'Isla Campbell', '02 Jun 2026', 6420],
  ['Greenbank Nurseries', 'York', 'Daniel Patel', '28 Apr 2026', 782.4, true],
  ['Hale & Sons Transport', 'Bolton', 'Louise Shaw', '11 Jun 2026', 0],
  ['Kingsway Dental Care', 'Hull', 'Maya Singh', '19 May 2026', 0],
  ['Lagan Fabrication', 'Belfast', 'Niamh Kelly', '14 Jun 2026', 2860],
  ['March Street Bakery', 'Norwich', 'Elliot Green', '01 Jun 2026', 404.6],
  ['Oakfield Surveyors', 'Derby', 'Zara Ahmed', '06 May 2026', 2550, true],
  ['Pennine Tool Hire', 'Oldham', 'Ian Lowe', '10 Jun 2026', 0],
  ['Severn Packaging', 'Worcester', 'Peter Lewis', '08 Jun 2026', 1290],
  ['Trent Office Supplies', 'Nottingham', 'Liz Wood', '03 Jun 2026', 0],
  ['Wye Valley Foods', 'Hereford', 'Sian Owen', '16 Jun 2026', 3320],
]
const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' })
const status = ([, , , , balance, overdue]: Customer) =>
  overdue ? 'Overdue' : balance ? 'Open' : 'Settled'
const total = (rows: Customer[]) => pounds.format(rows.reduce((sum, row) => sum + row[4], 0))
const stats = [
  ['Total customers', customers.length],
  ['Outstanding balance', total(customers)],
  ['Overdue balance', total(customers.filter((row) => status(row) === 'Overdue'))],
]
const headings = ['Customer', 'Contact', 'Last invoice', 'Status', 'Balance']
const pageSize = 8

function exportCustomers(rows: Customer[]) {
  const csv = [
    headings,
    ...rows.map((row) => [row[0], row[2], row[3], status(row), row[4].toFixed(2)]),
  ]
  const link = document.createElement('a')
  link.href = URL.createObjectURL(
    new Blob([csv.map((line) => line.join(',')).join('\r\n')], { type: 'text/csv' }),
  )
  link.download = 'customers.csv'
  link.click()
  URL.revokeObjectURL(link.href)
}

function CustomerList() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [start, setStart] = useState(0)
  const results = customers.filter(
    (row) =>
      (filter === 'All' || filter === status(row)) &&
      row.slice(0, 3).join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  const end = Math.min(start + pageSize, results.length)
  return (
    <div className="ledger">
      <aside>
        <div className="ledger-brand">
          <BookOpen aria-hidden="true" />
          Westmere
        </div>
        <nav aria-label="Workspace">
          <span aria-disabled="true">
            <LayoutDashboard aria-hidden="true" />
            Overview
          </span>
          <a href="#customers" aria-current="page">
            <Users aria-hidden="true" />
            Customers
          </a>
          <span aria-disabled="true">
            <ReceiptText aria-hidden="true" />
            Invoices
          </span>
          <span aria-disabled="true">
            <Landmark aria-hidden="true" />
            Banking
          </span>
          <span aria-disabled="true">
            <ChartColumn aria-hidden="true" />
            Reports
          </span>
          <span aria-disabled="true">
            <Settings aria-hidden="true" />
            Settings
          </span>
        </nav>
        <div className="ledger-user">
          <b aria-hidden="true">JW</b>
          <div>
            Jo Walker<small>Finance manager</small>
          </div>
        </div>
      </aside>
      <main id="customers">
        <header>
          <h1>Customers</h1>
          <Button disabled={!results.length} onClick={() => exportCustomers(results)}>
            <Download aria-hidden="true" />
            Export CSV
          </Button>
        </header>
        <dl>
          {stats.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <section aria-label="Customer directory">
          <div className="ledger-tools">
            <label>
              Search customers
              <Input
                type="search"
                placeholder="Company, contact or city"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setStart(0)
                }}
              />
            </label>
            <div role="group" aria-label="Filter by payment status">
              {['All', 'Open', 'Overdue', 'Settled'].map((name) => (
                <Button
                  key={name}
                  variant={filter === name ? 'secondary' : 'ghost'}
                  aria-pressed={filter === name}
                  onClick={() => {
                    setFilter(name)
                    setStart(0)
                  }}
                >
                  {name}
                </Button>
              ))}
            </div>
          </div>
          <div className="ledger-scroll">
            <table aria-label="Customer balances">
              <thead>
                <tr>
                  {headings.map((title) => (
                    <th scope="col" key={title}>
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.slice(start, end).map((row) => {
                  const [company, city, contact, invoice, balance] = row
                  return (
                    <tr key={company}>
                      <th scope="row">
                        {company}
                        <small>{city}</small>
                      </th>
                      <td>{contact}</td>
                      <td>{invoice}</td>
                      <td>
                        <span className="ledger-status" data-status={status(row)}>
                          {status(row)}
                        </span>
                      </td>
                      <td>{pounds.format(balance)}</td>
                    </tr>
                  )
                })}
                {!results.length && (
                  <tr>
                    <td colSpan={5}>No matching customers. Try a different search or status.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <footer>
            <span role="status">
              {results.length
                ? `${start + 1}–${end} of ${results.length} customers`
                : '0 customers'}
            </span>
            <div>
              <Button
                variant="outline"
                size="sm"
                disabled={!start}
                onClick={() => setStart(start - pageSize)}
              >
                <ChevronLeft aria-hidden="true" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={end === results.length}
                onClick={() => setStart(end)}
              >
                Next
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </footer>
        </section>
      </main>
    </div>
  )
}
