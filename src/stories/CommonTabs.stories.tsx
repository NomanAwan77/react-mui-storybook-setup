import { Box } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import Tabs from "../components/Common/Tabs";

const tabItems = [
  { label: "Upcoming Appointments", value: "upcoming" },
  { label: "Visit History", value: "history" },
  { label: "Invoices", value: "invoices" },
];

const meta = {
  title: "Common/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    tabs: tabItems,
    orientation: "horizontal",
    variant: "standard",
    value: tabItems[0].value,
    onChange: () => {},
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    variant: {
      control: "select",
      options: ["standard", "scrollable", "fullWidth"],
    },
  },
  render: (args) => {
    const [value, setValue] = useState<string | number>(tabItems[0].value);

    return (
      <Box sx={{ p: 2, minHeight: 220 }}>
        <Tabs {...args} value={value} onChange={setValue} />
      </Box>
    );
  },
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    sx: {
      borderRight: 1,
      borderColor: "divider",
      width: 240,
      alignItems: "flex-start",
    },
  },
};
