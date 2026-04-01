import type { Meta, StoryObj } from '@storybook/angular';
import { ToastComponent } from '../../projects/ui-components/src/lib/components/toast/toast';

const meta: Meta<ToastComponent> = {
  title: 'Components/toast',
  component: ToastComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<ToastComponent>;

export const Default: Story = {};
