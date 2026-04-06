import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from '../../projects/ui-components/src/lib/components/form-checkbox/form-checkbox';

const meta: Meta<CheckboxComponent> = {
    title: 'Components/FormCheckbox',
    component: CheckboxComponent,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
    args: {
        label: 'Name',
    },
};

