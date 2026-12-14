import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './atoms/Button'
import { EmptyState } from './EmptyState'

const Folder = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
)

const meta = {
  title: 'Molecules/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  argTypes: {
    compact: { control: 'boolean' },
  },
} as Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { title: 'No blobs yet', description: 'Create your first blob to get started.', icon: <Folder /> },
}

export const WithAction: Story = {
  args: {
    title: 'No blobs yet',
    description: 'Create your first blob to get started.',
    icon: <Folder />,
    actions: <Button size="sm">New blob</Button>,
  },
}

export const Compact: Story = {
  args: { title: 'Coming soon', description: 'MCP server management is not built yet.', compact: true },
}
