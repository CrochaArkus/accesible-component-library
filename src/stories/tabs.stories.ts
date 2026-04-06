import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { TabsComponent } from '../../projects/ui-components/src/lib/components/tabs/tabs';
import { TabComponent } from '../../projects/ui-components/src/lib/components/tab/tab';

const meta: Meta<TabsComponent> = {
  title: 'Components/tabs',
  component: TabsComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [TabComponent]
    })
  ],
  parameters: {
    docs: {
      description: {
        component: `A tabs component that allows switching between different content sections.
        Basic Usage:
\`\`\`html
<ui-tabs>
  <ui-tab label="Tab 1">
    Content 1
  </ui-tab>

  <ui-tab label="Tab 2">
    Content 2
  </ui-tab>

  <ui-tab label="Tab 3">
    <div>Content 3</div>
    <button>Button in Tab 3</button>
  </ui-tab>
</ui-tabs>
\`\`\`
In this example, we have a \`ui-tabs\` component that contains three \`ui-tab\` components. Each tab has a label and associated content. When a tab is selected, its content is displayed while the others are hidden.`
      }
    }
  }
};

export default meta;

type Story = StoryObj<TabsComponent>;

export const Default: Story = {
  args: {},
  render: (args) => ({
    props: {
      ...args
    },
    template: `
      <ui-tabs>
        <ui-tab label="Tab 1">
          Content 1
        </ui-tab>

        <ui-tab label="Tab 2">
          Content 2
        </ui-tab>

        <ui-tab label="Tab 3">
          <div>Content 3</div>
          <button>Button in Tab 3</button>
        </ui-tab>
      </ui-tabs>
    `
  })
};
