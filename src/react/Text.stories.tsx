import type { Meta, StoryObj } from '@storybook/react'
import { Text } from './Text'
import { Stack } from './Stack'

const meta = {
  title: 'Atoms/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'body', 'body-sm', 'caption', 'overline', 'code'] },
    color: { control: 'select', options: ['inherit', 'default', 'subtle', 'primary', 'success', 'warning', 'danger'] },
  },
} as Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'Helps neighbours fix things instead of throwing them away.' } }

export const AllVariants: Story = {
  render: () => (
    <Stack gap="sm">
      <Text variant="overline">Overline</Text>
      <Text variant="h1">Heading 1</Text>
      <Text variant="h2">Heading 2</Text>
      <Text variant="h3">Heading 3</Text>
      <Text variant="h4">Heading 4</Text>
      <Text variant="h5">Heading 5</Text>
      <Text variant="body">Body — the default for running text.</Text>
      <Text variant="body-sm">Body small — secondary text.</Text>
      <Text variant="caption">Caption — hints and metadata</Text>
      <Text variant="code">npm run dev</Text>
    </Stack>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack gap="xs">
      {(['default', 'subtle', 'primary', 'success', 'warning', 'danger'] as const).map(c => (
        <Text key={c} color={c}>{c}</Text>
      ))}
    </Stack>
  ),
}
