import type { Meta, StoryObj } from '@storybook/angular';
import { Navbar } from '../../projects/ui-components/src/lib/components/navbar/navbar';


const meta: Meta<Navbar> = {
    title: 'Components/Navbar',
    component: Navbar,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `A responsive navigation bar component that displays a list of links.
Basic Usage:
\`\`\`html
<ui-navbar [options]="navOptions"></ui-navbar>
\`\`\`
where \`navOptions\` is an array of objects with \`title\` and \`url\` properties. The navbar will render these options as navigation links. The component also includes a toggle button for mobile view to show or hide the menu. When the toggle button is clicked, the menu will expand or collapse accordingly.`
            }
        }
    }
};

export default meta;

type Story = StoryObj<Navbar>;

export const Default: Story = {
    args: {
        options: [
            { title: 'Home', url: '#' },
            { title: 'Products', url: '#' },
            { title: 'About', url: '#' },
            { title: 'Contact', url: '#' },
        ]
    },
};