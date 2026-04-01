import type { Meta, StoryObj } from '@storybook/angular';
import { DropdownComponent } from '../../projects/ui-components/src/lib/components/dropdown/dropdown';

const meta: Meta<DropdownComponent> = {
  title: 'Components/dropdown',
  component: DropdownComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<DropdownComponent>;

export const Default: Story = {};
