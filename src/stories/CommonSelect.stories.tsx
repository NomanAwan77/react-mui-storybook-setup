import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import Select from "../components/Common/Select";

const PET_OPTIONS = [
  { label: "Dog", value: "dog" },
  { label: "Cat", value: "cat" },
  { label: "Bird", value: "bird" },
  { label: "Rabbit in Jungle", value: "rabbit-in-jungle" },
];

const APPOINTMENT_OPTIONS = [
  { label: "Annual checkup", value: "checkup" },
  { label: "Vaccination", value: "vaccination" },
  { label: "Dental cleaning", value: "dental" },
  { label: "Surgery", value: "surgery" },
];

const meta = {
  title: "Common/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    options: PET_OPTIONS,
    defaultValue: "",
  },
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "secondary"],
      description: "primary (#C55220) | secondary (#163D4B, default)",
    },
    size: {
      control: "select",
      options: ["small", "medium"],
      description: "small | medium (default)",
    },
    label: { control: "text" },
    helperText: { control: "text" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
    required: { control: "boolean" },
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Pet type",
    color: "secondary",
    size: "medium",
    options: PET_OPTIONS,
    defaultValue: "rabbit-in-jungle",
  },
};

// ── Colors ──────────────────────────────────────────────────────────────────

export const Secondary: Story = {
  name: "Color: Secondary (default)",
  args: {
    label: "Pet type",
    color: "secondary",
    defaultValue: "dog",
  },
};

export const Primary: Story = {
  name: "Color: Primary",
  args: {
    label: "Pet type",
    color: "primary",
    defaultValue: "cat",
  },
};

// ── Sizes ────────────────────────────────────────────────────────────────────

export const SizeMedium: Story = {
  name: "Size: Medium — 47px height, 12px 25px padding (default)",
  args: {
    label: "Appointment",
    size: "medium",
    options: APPOINTMENT_OPTIONS,
    defaultValue: "checkup",
  },
};

export const SizeSmall: Story = {
  name: "Size: Small — 8px 13px padding, 13px font",
  args: {
    label: "Appointment",
    size: "small",
    options: APPOINTMENT_OPTIONS,
    defaultValue: "vaccination",
  },
};

// ── Width ────────────────────────────────────────────────────────────────────

export const FullWidth: Story = {
  args: {
    label: "Select pet",
    fullWidth: true,
    defaultValue: "dog",
  },
};

// ── With helper text ─────────────────────────────────────────────────────────

export const WithHelperText: Story = {
  args: {
    label: "Pet type",
    helperText: "Select the type of pet for your appointment.",
    defaultValue: "",
  },
};

// ── Error state ───────────────────────────────────────────────────────────────

export const WithError: Story = {
  args: {
    label: "Pet type",
    errorMessage: "Please select a pet type.",
    defaultValue: "",
  },
};

// ── States ────────────────────────────────────────────────────────────────────

export const Disabled: Story = {
  args: {
    label: "Pet type",
    disabled: true,
    defaultValue: "dog",
  },
};

export const Required: Story = {
  args: {
    label: "Pet type",
    required: true,
    defaultValue: "",
  },
};

// ── Controlled example ────────────────────────────────────────────────────────

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>("");
    return (
      <Select
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value as string)}
        label="Controlled select"
        helperText={value ? `Selected: ${value}` : "Nothing selected yet"}
      />
    );
  },
  args: {
    options: PET_OPTIONS,
  },
};

// ── No label ─────────────────────────────────────────────────────────────────

export const NoLabel: Story = {
  args: {
    defaultValue: "dog",
  },
};
