import type { Meta, StoryObj } from "@storybook/react-vite";
import TextArea from "../components/Common/TextArea";

const meta = {
  title: "Common/TextArea",
  component: TextArea,
  tags: ["autodocs"],
  args: {
    placeholder: "Placeholder",
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
    required: { control: "boolean" },
    minRows: { control: "number", min: 1, max: 20 },
  },
} satisfies Meta<typeof TextArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Enter your message...",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Comments",
    placeholder: "Comments*",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Comments",
    placeholder: "Please include name of medication, strength (mg), and quantity.",
    helperText: "Please Include Name of Medication, Strength (mg), and Quantity.",
  },
};

export const Error: Story = {
  args: {
    label: "Required field",
    placeholder: "This field is required",
    error: true,
    helperText: "This field is required.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    placeholder: "Disabled",
    value: "Disabled value",
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    label: "Full width",
    placeholder: "Full width textarea",
    fullWidth: true,
  },
};

export const MinRows: Story = {
  args: {
    label: "Custom rows",
    placeholder: "minRows = 6",
    minRows: 6,
    fullWidth: true,
  },
};
