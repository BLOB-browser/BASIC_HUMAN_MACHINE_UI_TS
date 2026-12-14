import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Textarea } from './atoms/Textarea'

const meta = {
  title: 'Atoms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    resizable: { control: 'boolean' },
    disabled:  { control: 'boolean' },
  },
} as Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { label: 'Description', placeholder: 'What should this blob do?', rows: 3 },
}

export const WithHelper: Story = {
  args: { label: 'Notes', placeholder: 'Anything to remember…', helper: 'Shift+Enter for a new line.', rows: 3 },
}

export const WithError: Story = {
  args: { label: 'Task', placeholder: 'Describe the task', error: 'A task needs a description.', rows: 3 },
}

export const NotResizable: Story = {
  args: { placeholder: 'Fixed height', resizable: false, rows: 2 },
}

export const WithCount: Story = {
  render: () => {
    const [value, setValue] = useState('Summarise the docs in three bullets')
    return (
      <div style={{ width: '360px' }}>
        <Textarea label="Prompt" value={value} onChange={e => setValue(e.target.value)} maxLength={80} showCount rows={3} />
      </div>
    )
  },
}
