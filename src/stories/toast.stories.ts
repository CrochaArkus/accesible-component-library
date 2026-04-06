import type { Meta, StoryObj } from '@storybook/angular';
import { ToastComponent } from '../../projects/ui-components/src/lib/components/toast/toast';

const meta: Meta<ToastComponent> = {
  title: 'Components/toast',
  component: ToastComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `A toast component that displays a brief message at the bottom of the screen.
        Basic Usage:
\`\`\`html
<button (click)="showToast()">Show Toast</button>

<ui-toast
  [(visible)]="visible"
  [message]="message"
  [duration]="duration"
></ui-toast>
\`\`\`
In this example, we have a button that triggers the display of the toast when clicked. The \`ui-toast\` component is bound to the \`visible\`, \`message\`, and \`duration\` properties. When the button is clicked, the toast will appear with the specified message and automatically disappear after the specified duration.`
      }
    }
  }
};

export default meta;

type Story = StoryObj<ToastComponent>;

export const Default: Story = {
  args: {
    visible: false,
    message: '',
    duration: 3000
  },
  argTypes: {
    visible: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
    message: { control: 'text', table: { defaultValue: { summary: '' } } },
    duration: { control: 'number', table: { defaultValue: { summary: '3000' } } }
  },
  render: (args) => ({
    props: {
      ...args,
      showToast() {
        this['visible'] = true;
        this['message'] = 'Hello, World!';
        this['duration'] = 3000;
      }
    },
    template: `
      <button (click)="showToast()">Show Toast</button>

      <ui-toast
        [(visible)]="visible"
        [message]="message"
        [duration]="duration"
      ></ui-toast>
    `
  })
};