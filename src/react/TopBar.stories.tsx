import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Avatar } from './Avatar'
import { Button } from './atoms/Button'
import { TopBar } from './TopBar'

const meta = {
  title: 'Molecules/TopBar',
  component: TopBar,
  tags: ['autodocs'],
  argTypes: {
    variant:     { control: 'select', options: ['default', 'floating', 'ghost'] },
    centerTitle: { control: 'boolean' },
    draggable:   { control: 'boolean' },
  },
} as Meta<typeof TopBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { title: 'BLOB development' },
}

export const CenteredTitle: Story = {
  args: {
    title: 'Settings',
    centerTitle: true,
    leading: <Button variant="ghost" size="sm">Back</Button>,
    trailing: <Button variant="ghost" size="sm">Done</Button>,
  },
}

/** App header: navigation on the left (active = current page), actions and profile on the right. */
export const AppHeader: Story = {
  render: () => {
    const [page, setPage] = useState('Home')
    return (
      <TopBar
        draggable
        leading={
          <>
            <Button variant="ghost" size="sm" active={page === 'Home'} onClick={() => setPage('Home')}>Home</Button>
            <Button variant="ghost" size="sm" active={page === 'Blobs'} onClick={() => setPage('Blobs')}>Blobs</Button>
          </>
        }
        trailing={
          <>
            <Button variant="ghost" size="sm" active={page === 'Settings'} onClick={() => setPage('Settings')}>Settings</Button>
            <Avatar size="xs" initials="M" />
          </>
        }
      />
    )
  },
}
