import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarDays, CookingPot, House, ListChecks, Menu } from 'lucide-react'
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

/** Names that people choose can be any length. This is as wide as the narrowest phones. */
export const LongLabels: StoryObj = {
  render: () => (
    <BottomNav label="Main" style={{ position: 'static', maxWidth: '20rem' }}>
      <BottomNavLink href="#home" icon={<House />} label="Home" />
      <BottomNavLink href="#jobs" icon={<ListChecks />} label="Household jobs this week" current />
      <BottomNavLink href="#calendar" icon={<CalendarDays />} label="Familienkalender" />
      <BottomNavLink href="#recipes" icon={<CookingPot />} label="Recipes to try" />
      <BottomNavButton icon={<Menu />} label="More" aria-haspopup="dialog" />
    </BottomNav>
  ),
}
