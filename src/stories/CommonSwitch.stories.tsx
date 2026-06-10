import type { Meta, StoryObj } from "@storybook/react-vite";
import Switch from "../components/Common/Switch";

const meta = {
  title: "Common/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: {
    defaultChecked: true,
  },
  argTypes: {
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "small | medium (default) | large",
    },
    color: {
      control: "select",
      options: ["primary", "secondary"],
      description:
        "primary (#C55220 orange) | secondary (#163D4B teal, default)",
    },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SecondaryOn: Story = {
  name: "Color: Secondary — On (#163D4B)",
  args: { color: "secondary" },
};

export const PrimaryOn: Story = {
  name: "Color: Primary — On (#C55220)",
  args: { color: "primary" },
};

export const Off: Story = {
  name: "Off state (#D4D4D4)",
  args: { checked: false },
};

export const SizeSmall: Story = {
  name: "Size: Small (34×20)",
  args: { size: "small", color: "secondary" },
};

export const SizeMedium: Story = {
  name: "Size: Medium (46×27) — default",
  args: { size: "medium", color: "secondary" },
};

export const SizeLarge: Story = {
  name: "Size: Large (58×34)",
  args: { size: "large", color: "secondary" },
};

export const SmallPrimary: Story = {
  args: { size: "small", color: "primary" },
};

export const MediumPrimary: Story = {
  args: { size: "medium", color: "primary" },
};

export const LargePrimary: Story = {
  args: { size: "large", color: "primary" },
};

export const Disabled: Story = {
  args: { disabled: true, checked: true },
};

export const DisabledOff: Story = {
  args: { disabled: true, checked: false },
};
