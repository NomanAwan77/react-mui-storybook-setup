import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import ActionCard from "../components/Common/ActionCard";
import { CalannderIcon, PrescriptionIcon } from "../assets/icon";

const meta = {
  title: "Common/ActionCard",
  component: ActionCard,
  tags: ["autodocs"],
  args: {
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "primaryLight"],
    },
  },
} satisfies Meta<typeof ActionCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: "Book an Appointment",
    variant: "primary",
  },
};

export const PrimaryLight: Story = {
  args: {
    label: "Request Prescription Refill",
    variant: "primaryLight",
  },
};

export const WithIcon: Story = {
  args: {
    label: "Book an Appointment",
    variant: "primary",
    icon: <CalannderIcon />,
  },
};

export const WithPrescriptionIcon: Story = {
  args: {
    label: "Request Prescription Refill",
    variant: "primaryLight",
    icon: <PrescriptionIcon />,
  },
};
