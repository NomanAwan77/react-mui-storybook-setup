import type { Meta, StoryObj } from "@storybook/react-vite";
import Input from "../components/Common/Input";

const meta = {
  title: "Common/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    placeholder: "Placeholder",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["outlined", "filled", "standard"],
    },
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
    required: { control: "boolean" },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithLabel: Story = {
  args: {
    label: "Label",
    placeholder: "Enter value",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Email",
    placeholder: "you@example.com",
    helperText: "We'll never share your email.",
  },
};

export const Error: Story = {
  args: {
    label: "Required field",
    error: true,
    helperText: "This field is required.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    value: "Disabled value",
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    label: "Full width",
    placeholder: "Full width input",
    fullWidth: true,
  },
};

export const CustomSx: Story = {
  args: {
    label: "Custom styles via sx / slotProps",
    placeholder: "One-off overrides",
    sx: {
      "& .MuiOutlinedInput-root": {
        borderRadius: "8px",
        backgroundColor: "gray.main",
      },
    },
    slotProps: {
      inputLabel: { sx: { color: "primary.main" } },
      input: { sx: { fontWeight: 700 } },
    },
  },
};
