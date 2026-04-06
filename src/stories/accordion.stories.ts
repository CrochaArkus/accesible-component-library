import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { AccordionComponent } from '../../projects/ui-components/src/lib/components/accordion/accordion';
import { AccordionItemComponent } from '../../projects/ui-components/src/lib/components/accordion-item-component/accordion-item-component';

const meta: Meta<AccordionComponent> = {
  title: 'Components/accordion',
  component: AccordionComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [AccordionItemComponent]
    })
  ],
  parameters: {
    docs: {
      description: {
        component: `An accordion component that allows users to expand and collapse sections of content.
        Basic Usage:
  \`\`\`html
  <ui-accordion>
  <ui-accordion-item title="Section 1">
    Content 1
  </ui-accordion-item>

  <ui-accordion-item title="Section 2">
    <div>Content 2</div>
    <button>Button in Section 2</button>
  </ui-accordion-item>
</ui-accordion>
  \`\`\`
In this example, we have an \`ui-accordion\` component with three sections. Each section has a title and corresponding content. When a user clicks on a section title, the content will expand or collapse accordingly. Only one section can be open at a time.`
      }
    }
  }
};

export default meta;

type Story = StoryObj<AccordionComponent>;

export const Default: Story = {
  args: {
  },
  render: (args) => ({
    props: args,
    template: `
      <ui-accordion>
  <ui-accordion-item title="Section 1">
    Content 1
  </ui-accordion-item>

  <ui-accordion-item title="Section 2">
    <div>Content 2</div>
    <button>Button in Section 2</button>
  </ui-accordion-item>
</ui-accordion>
    `
  })

};