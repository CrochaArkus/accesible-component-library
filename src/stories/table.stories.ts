import type { Meta, StoryObj } from '@storybook/angular';
import { TableComponent } from '../../projects/ui-components/src/lib/components/table/table';

const meta: Meta<TableComponent> = {
  title: 'Components/table',
  component: TableComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<TableComponent>;

export const Default: Story = {};
