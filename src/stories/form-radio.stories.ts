import type { Meta, StoryObj } from '@storybook/angular';
import { RadioComponent } from '../../projects/ui-components/src/lib/components/form-radio/form-radio';

const meta: Meta<RadioComponent> = {
    title: 'Components/FormRadio',
    component: RadioComponent,
    tags: ['autodocs']
};

export default meta;

type Story = StoryObj<RadioComponent>;

export const Default: Story = {
    args: {
        options: ['Option 1', 'Option 2', 'Option 3'],
    },
};

