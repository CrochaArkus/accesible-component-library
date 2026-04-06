import type { Meta, StoryObj } from '@storybook/angular';
import { DropdownComponent } from '../../projects/ui-components/src/lib/components/dropdown/dropdown';

const meta: Meta<DropdownComponent> = {
  title: 'Components/dropdown',
  component: DropdownComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `A dropdown component that allows users to select an option from a list.
        Basic Usage:
\`\`\`html
<ui-dropdown [options]="['Option 1', 'Option 2', 'Option 3']"></ui-dropdown>
\`\`\`
In this example, we have a \`ui-dropdown\` component with an array of options. When the user clicks on the dropdown, it will display the list of options. The user can then select an option, which will update the selected value in the component. The dropdown can also be customized with additional features such as disabled state, custom styling, and more.`
      }
    }
  }
};

export default meta;

type Story = StoryObj<DropdownComponent>;

export const Default: Story = {
  args: {
    options: ['Option 1', 'Option 2', 'Option 3']
  }
};
