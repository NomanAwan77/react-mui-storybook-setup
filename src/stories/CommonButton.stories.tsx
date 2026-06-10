import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import Button from "../components/Common/Button";

const meta = {
  title: "Common/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    onClick: fn(),
    children: "Button",
  },
  argTypes: {
    color: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "creme",
        "gray",
        "nightBlue",
        "success",
        "info",
        "warning",
        "error",
      ],
    },
    variant: {
      control: "select",
      options: ["contained", "outlined", "text"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    color: "primary",
  },
};

export const Secondary: Story = {
  args: {
    color: "secondary",
  },
};

export const Creme: Story = {
  args: {
    color: "creme",
  },
};

export const NightBlue: Story = {
  args: {
    color: "nightBlue",
  },
};

export const Gray: Story = {
  args: {
    color: "gray",
  },
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    color: "primary",
  },
};

export const Text: Story = {
  args: {
    variant: "text",
    color: "primary",
  },
};
