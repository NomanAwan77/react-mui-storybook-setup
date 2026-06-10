import type { Meta, StoryObj } from "@storybook/react-vite";
import { Box } from "@mui/material";
import Table, { type TableColumn } from "../components/Common/Table";

type SimpleRow = {
  id: string;
  col1: string;
  col2: string;
  col3: string;
};

const columns: TableColumn<SimpleRow>[] = [
  {
    name: "Column One",
    id: "col1",
    selector: (row) => row.col1,
    minWidth: 120,
  },
  {
    name: "Column Two",
    id: "col2",
    selector: (row) => row.col2,
    minWidth: 120,
  },
  {
    name: "Column Three",
    id: "col3",
    selector: (row) => row.col3,
    minWidth: 120,
  },
];

const rows: SimpleRow[] = [
  { id: "1", col1: "Row 1 / A", col2: "Row 1 / B", col3: "Row 1 / C" },
  { id: "2", col1: "Row 2 / A", col2: "Row 2 / B", col3: "Row 2 / C" },
  { id: "3", col1: "Row 3 / A", col2: "Row 3 / B", col3: "Row 3 / C" },
];

const meta: Meta<typeof Table<SimpleRow>> = {
  title: "Common/Table",
  component: Table,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <Box sx={{ maxWidth: 500 }}>
        <Story />
      </Box>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultHeader: Story = {
  args: {
    columns,
    rows,
  },
};

export const PrimaryHeader: Story = {
  args: {
    columns,
    rows,
    rowHeader: "primaryHeader",
  },
};

export const SecondaryHeader: Story = {
  args: {
    columns,
    rows,
    rowHeader: "secondaryHeader",
  },
};
