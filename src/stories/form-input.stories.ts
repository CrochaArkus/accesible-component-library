import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from '../../projects/ui-components/src/lib/components/form-input/form-input';

const meta: Meta<InputComponent> = {
    title: 'Components/FormInput',
    component: InputComponent,
};

export default meta;

type Story = StoryObj<InputComponent>;

export const Default: Story = {
    args: {
        label: 'Name',
    },
};

