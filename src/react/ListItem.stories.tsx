import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { ListItem } from './ListItem'

const Dot = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
)
const Gear = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></svg>
)
const Home = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>
)

const meta = {
  title: 'Molecules/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  argTypes: {
    active:   { control: 'boolean' },
    disabled: { control: 'boolean' },
    danger:   { control: 'boolean' },
    iconOnly: { control: 'boolean' },
  },
} as Meta<typeof ListItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { label: 'BLOB development', onClick: () => {} },
}

export const WithDescriptionAndTrailing: Story = {
  args: { label: 'Summarise the docs', description: 'Open · 2 steps', leading: <Dot />, trailing: '5 min', onClick: () => {} },
}

export const Active: Story = {
  args: { label: 'BLOB development', active: true, onClick: () => {} },
}

export const Danger: Story = {
  args: { label: 'Sign out', danger: true, onClick: () => {} },
}

/** A side-panel navigation: one item is active, the rest are clickable. */
export const Navigation: Story = {
  render: () => {
    const items = ['BLOB development', 'Recipes', 'Bakery Zürich']
    const [active, setActive] = useState(items[0])
    return (
      <nav style={{ width: '220px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {items.map(i => <ListItem key={i} label={i} active={i === active} onClick={() => setActive(i)} />)}
      </nav>
    )
  },
}

/** Icon rail: `iconOnly` centers the icon; `label` becomes its accessible name. */
export const IconRail: Story = {
  render: () => {
    const [active, setActive] = useState('Home')
    return (
      <nav style={{ width: '48px', display: 'flex', flexDirection: 'column', background: 'var(--color-surface-sunken, var(--color-bg))' }}>
        <ListItem iconOnly label="Home" leading={<Home />} active={active === 'Home'} onClick={() => setActive('Home')} />
        <ListItem iconOnly label="Settings" leading={<Gear />} active={active === 'Settings'} onClick={() => setActive('Settings')} />
      </nav>
    )
  },
}
