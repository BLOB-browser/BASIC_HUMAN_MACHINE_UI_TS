import type { Meta, StoryObj } from '@storybook/react'
import { Divider } from './Divider'
import { Stack } from './Stack'
import { Text } from './Text'

const meta = {
  title: 'Atoms/Divider',
  component: Divider,
  tags: ['autodocs'],
} as Meta<typeof Divider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithLabel: Story = { args: { label: 'or' } }
export const Vertical: Story = {
  render: () => (
    <Stack direction="row" gap="md" style={{ height: 24 }} align="center">
      <Text>Left</Text><Divider vertical /><Text>Right</Text>
    </Stack>
  ),
}
