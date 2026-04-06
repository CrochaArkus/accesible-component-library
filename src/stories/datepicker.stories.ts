import type { Meta, StoryObj } from '@storybook/angular';
import { DatepickerComponent } from '../../projects/ui-components/src/lib/components/datepicker/datepicker';

const meta: Meta<DatepickerComponent> = {
  title: 'Components/datepicker',
  component: DatepickerComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `A datepicker component that allows users to select a date from a calendar.
        Basic Usage:
\`\`\`html
<ui-datepicker [(selectedDate)]="selectedDate"></ui-datepicker>
\`\`\`
In this example, we have a \`ui-datepicker\` component that is bound to the \`selectedDate\` property. When the user selects a date from the calendar, the \`selectedDate\` property will be updated with the chosen date. The datepicker can also be configured with additional options such as minimum and maximum selectable dates, date format, and more.`
      }
    }
  }
};

export default meta;

type Story = StoryObj<DatepickerComponent>;

export const Default: Story = {};
