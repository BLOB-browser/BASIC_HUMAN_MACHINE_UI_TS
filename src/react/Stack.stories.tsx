import type { Meta, StoryObj } from '@storybook/react'
import { Stack } from './Stack'
import { Button } from './atoms/Button'
import { Badge } from './Badge'
import { Text } from './Text'

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    gap: { control: 'select', options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'] },
    align: { control: 'select', options: [undefined, 'start', 'center', 'end', 'stretch'] },
    justify: { control: 'select', options: [undefined, 'start', 'center', 'end', 'between'] },
    wrap: { control: 'boolean' },
  },
} as Meta<typeof Stack>

export default meta
type Story = StoryObj<typeof meta>

export const Column: Story = {
  args: {
    children: [<Text key="t" variant="h3">Repair café</Text>, <Text key="b">Every first Saturday, 10–14h.</Text>, <Button key="c" size="sm">Sign up</Button>],
    align: 'start',
  },
}

export const Row: Story = {
  args: {
    direction: 'row',
    align: 'center',
    justify: 'between',
    children: [<Text key="t" variant="h4">Opening hours</Text>, <Badge key="b" variant="success">Open</Badge>],
  },
}
