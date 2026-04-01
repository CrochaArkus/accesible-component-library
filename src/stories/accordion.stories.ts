import type { Meta, StoryObj } from '@storybook/angular';
import { AccordionComponent } from '../../projects/ui-components/src/lib/components/accordion/accordion';

const meta: Meta<AccordionComponent> = {
  title: 'Components/accordion',
  component: AccordionComponent,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<AccordionComponent>;

export const Default: Story = {};
