import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from '../../projects/ui-components/src/lib/components/button/button';

const meta: Meta<Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `A button component that can be used to trigger actions or navigate to different pages.
        Basic Usage:
\`\`\`html
<ui-button [label]="Click Me" (click)="handleClick()" [variant]="primary"></ui-button>
\`\`\`
In this example, we have a \`ui-button\` component with a label of "Click Me". When the button is clicked, it will trigger the \`handleClick()\` method in the parent component. The button can also be customized with different variants (primary, secondary) and can be disabled when needed. `
      }
    }
  }
};

export default meta;

type Story = StoryObj<Button>;

export const Primary: Story = {
  args: {
    label: 'Primary Button',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    label: 'Secondary Button',
    variant: 'secondary',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Button',
    disabled: true,
  },
};