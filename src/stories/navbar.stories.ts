import type { Meta, StoryObj } from '@storybook/angular';
import { Navbar } from '../../projects/ui-components/src/lib/components/navbar/navbar';


const meta: Meta<Navbar> = {
    title: 'Components/Navbar',
    component: Navbar,
};

export default meta;

type Story = StoryObj<Navbar>;

export const Default: Story = {
    args: {},
};