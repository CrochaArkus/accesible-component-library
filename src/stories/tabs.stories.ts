import type { Meta, StoryObj } from '@storybook/angular';
import { TabsComponent } from '../../projects/ui-components/src/lib/components/tabs/tabs';

const meta: Meta<TabsComponent> = {
  title: 'Components/tabs',
  component: TabsComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<TabsComponent>;

export const Default: Story = {};
