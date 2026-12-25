import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarDays, House, ListChecks, PanelLeft, Settings2 } from 'lucide-react'
import { SideNav, SideNavLink, SideNavSection } from '../../index'
export default { title: 'Patterns/SideNav' } satisfies Meta

function Example({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <SideNav
      label="Main"
      collapsed={collapsed}
      style={{ height: '28rem' }}
      header={
        <div className="pds-side-nav-brand">
          <span className="pds-side-nav-label">Ledger</span>
          <button
            type="button"
            className="pds-side-nav-button"
            aria-label={collapsed ? 'Unfold navigation' : 'Fold navigation'}
          >
            <PanelLeft aria-hidden />
          </button>
        </div>
      }
      footer={<SideNavLink href="#settings" icon={<Settings2 />} label="Settings" />}
    >
      <SideNavSection title="Pages">
        <SideNavLink href="#home" icon={<House />} label="Home" current />
        <SideNavLink
          href="#tasks"
          icon={<ListChecks />}
          label="Tasks"
          count={4}
          countLabel="4 due"
        />
        <SideNavLink href="#calendar" icon={<CalendarDays />} label="Calendar" />
      </SideNavSection>
    </SideNav>
  )
}
export const Default: StoryObj = { render: () => <Example /> }
export const Collapsed: StoryObj = { render: () => <Example collapsed /> }
