import type { Meta, StoryObj } from '@storybook/angular';
import { ModalComponent } from '../../projects/ui-components/src/lib/components/modal/modal';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';

const meta: Meta = {
    title: 'Components/Modal',
    component: ModalComponent,
    decorators: [
        moduleMetadata({
            imports: [CommonModule, ModalComponent],
        }),
    ],
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `A modal component that displays content in a dialog overlay.
Basic Usage:
\`\`\`html
<button (click)="isOpen = true">Open Modal</button>
<ui-modal
  [open]="isOpen"
  (closed)="isOpen = false"
    title="Example Modal"
>
  <div modal-body>
    <p>Modal Content</p>
    </div>
    <div modal-footer>
    <button (click)="isOpen = false">Close</button>
  </div>
</ui-modal>
\`\`\`
In this example, we have a button that triggers the display of the modal when clicked. The \`ui-modal\` component is bound to the \`isOpen\` property, which controls whether the modal is open or closed. The modal also has a title and contains body content and a footer with a close button. When the close button is clicked, the modal will close by setting \`isOpen\` to false. The modal can also be closed by clicking outside of it or pressing the Escape key.`
            }
        }
    }
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
    args: {
        open: false,
    },
    render: () => ({
        props: {
            isOpen: false,
        },
        template: `
<button (click)="isOpen = true">Open Modal</button>

  <ui-modal
    [open]="isOpen"
    (closed)="isOpen = false"
    title="Example Modal"
  >
    <div modal-body>
        <p>Modal Content</p>
    </div>
    <div modal-footer>
        <button (click)="isOpen = false">Close</button>
    </div>
    <input placeholder="Focus test" />
  </ui-modal>
`,

    }),
};
