import { Box } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import DatePicker from "../components/Common/DatePicker";

const meta = {
  title: "Common/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  args: {
    placeholder: "Select date",
    variant: "outlined",
    color: "secondary",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["outlined", "filled"],
    },
    color: {
      control: "select",
      options: ["primary", "secondary"],
    },
  },
  render: (args) => {
    const [value, setValue] = useState("");
    return (
      <Box sx={{ maxWidth: 320 }}>
        <DatePicker {...args} value={value} onChange={setValue} />
      </Box>
    );
  },
} satisfies Meta<typeof DatePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Filled: Story = {
  args: {
    variant: "filled",
  },
};

export const Primary: Story = {
  args: {
    color: "primary",
  },
};
