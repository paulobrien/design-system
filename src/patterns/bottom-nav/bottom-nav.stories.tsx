import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarDays, House, ListChecks, Menu } from 'lucide-react'
import { BottomNav, BottomNavButton, BottomNavLink } from '../../index'
export default { title: 'Patterns/BottomNav' } satisfies Meta

export const Default: StoryObj = {
  render: () => (
    <BottomNav label="Main" style={{ position: 'static', maxWidth: '24rem' }}>
      <BottomNavLink href="#home" icon={<House />} label="Home" current />
      <BottomNavLink href="#tasks" icon={<ListChecks />} label="Tasks" />
      <BottomNavLink href="#calendar" icon={<CalendarDays />} label="Calendar" />
      <BottomNavButton icon={<Menu />} label="More" aria-haspopup="dialog" />
    </BottomNav>
  ),
}
