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
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
    render: () => ({
        props: {
            isOpen: false,
        },
        template: `
<button (click)="isOpen = true">Open Modal</button>

  <ui-modal
    [open]="isOpen"
    (closed)="isOpen = false"
  >
    <p>Contenido del modal</p>
    <input placeholder="Focus test" />
  </ui-modal>
`,

    }),
};
