import type { Meta, StoryObj } from '@storybook/angular';
import { SkipNav } from '../../projects/ui-components/src/lib/components/skip-nav/skip-nav';

const meta: Meta<SkipNav> = {
    title: 'Components/SkipNav',
    component: SkipNav,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `A skip navigation component that provides a link to skip directly to the main content of the page.
Basic Usage:
\`\`\`html
<lib-skip-nav [option]="{ title: 'Skip to main content', url: '#main-content' }"></lib-skip-nav>
\`\`\`
In this example, we have a \`lib-skip-nav\` component that takes an \`option\` input. The \`option\` input is an object that contains a \`title\` and a \`url\`. The \`title\` is the text that will be displayed for the skip navigation link, and the \`url\` is the target location on the page where the user will be taken when they click the link. This component is typically used to improve accessibility by allowing users to quickly navigate to the main content of the page, bypassing repetitive navigation links.`
            }
        }
    }
};

export default meta;

type Story = StoryObj<SkipNav>;

export const Default: Story = {
    render: () => ({
        template: `
            <lib-skip-nav [option]="{ title: 'Skip to main content', url: '#main-content' }"></lib-skip-nav>
            `
    }),
};

