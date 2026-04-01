import type { Meta, StoryObj } from '@storybook/angular';
import { DatepickerComponent } from '../../projects/ui-components/src/lib/components/datepicker/datepicker';

const meta: Meta<DatepickerComponent> = {
  title: 'Components/datepicker',
  component: DatepickerComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<DatepickerComponent>;

export const Default: Story = {};
