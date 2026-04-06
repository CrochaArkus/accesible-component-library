import type { Meta, StoryObj } from '@storybook/angular';
import { TableComponent } from '../../projects/ui-components/src/lib/components/table/table';

const meta: Meta<TableComponent> = {
  title: 'Components/table',
  component: TableComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `A table component that displays data in a tabular format with pagination and sorting.
        Basic Usage:
\`\`\`html
<ui-table
  [columns]="columns"
  [data]="data"
  [pageSize]="pageSize"
></ui-table>
\`\`\`
In this example, we have a \`ui-table\` component that takes three inputs: \`columns\`, \`data\`, and \`pageSize\`. The \`columns\` input is an array of objects that define the keys and labels for the table columns. The \`data\` input is an array of objects that represent the rows of the table. The \`pageSize\` input determines how many rows are displayed per page. The table also supports sorting by clicking on the column headers and pagination controls to navigate through the data.`
      }
    }
  }
};

export default meta;

type Story = StoryObj<TableComponent>;

export const Default: Story = {
  args: {
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'age', label: 'Age' },
      { key: 'city', label: 'City' }
    ],
    data: [
      { name: 'Alice', age: 30, city: 'New York' },
      { name: 'Bob', age: 25, city: 'Los Angeles' },
      { name: 'Charlie', age: 35, city: 'Chicago' },
      { name: 'David', age: 28, city: 'Miami' },
      { name: 'Eve', age: 22, city: 'Seattle' },
      { name: 'Frank', age: 40, city: 'Boston' }
    ],
    pageSize: 2
  },
  render: (args) => ({
    props: {
      ...args
    },
    template: `
      <ui-table
        [columns]="columns"
        [data]="data"
        [pageSize]="pageSize"
      ></ui-table>
    `
  })
};
