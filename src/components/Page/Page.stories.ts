import type { Meta, StoryObj } from '@storybook/react-vite';

// ...existing code...

import { Page } from './Page';

const meta = {
  title: 'Example/Page',
  component: Page,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Render: Story = {};

// More on component testing: https://storybook.js.org/docs/writing-tests/interaction-testing
// Usunięto testy interakcji logowania, bo Page nie renderuje już przycisków logowania.
