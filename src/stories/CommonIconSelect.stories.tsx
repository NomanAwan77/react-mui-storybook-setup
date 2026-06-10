import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import IconSelect from "../components/Common/IconSelect";
import type { IconSelectOption } from "../utills/types";

import dogIcon from "../assets/dogIcon.svg";
import catIcon from "../assets/catIcon.svg";
import homeIcon from "../assets/homeIcon.svg";
import calendarIcon from "../assets/calendarIcon.svg";
import pawIconBlue from "../assets/pawIconBlue.svg";

const defaultOptions: IconSelectOption[] = [
  { label: "Dog", value: "dog", image: dogIcon },
  { label: "Cat", value: "cat", image: catIcon },
  { label: "Home", value: "home", image: homeIcon },
  { label: "Calendar", value: "calendar", image: calendarIcon },
  { label: "Paw", value: "paw", image: pawIconBlue },
];

type IconSelectStoryProps = Omit<
  React.ComponentProps<typeof IconSelect>,
  "control" | "name"
>;

function IconSelectWithForm(props: Partial<IconSelectStoryProps>) {
  const { control } = useForm({
    defaultValues: { option: props.placeholderValue ?? "" },
  });
  return (
    <IconSelect
      control={control}
      name="option"
      options={defaultOptions}
      placeholder="Select option"
      placeholderImage={pawIconBlue}
      {...props}
    />
  );
}

const meta = {
  title: "Common/IconSelect",
  component: IconSelectWithForm,
  tags: ["autodocs"],
  args: {
    options: defaultOptions,
    placeholder: "Select option",
    placeholderImage: pawIconBlue,
  },
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "secondary"],
    },
    size: {
      control: "select",
      options: ["small", "medium"],
    },
    fullWidth: { control: "boolean" },
    placeholder: { control: "text" },
  },
} satisfies Meta<typeof IconSelectWithForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithPlaceholderValue: Story = {
  args: {
    placeholderValue: "",
  },
};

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

export const Small: Story = {
  args: {
    size: "small",
  },
};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
    sx: { maxWidth: 280 },
  },
};

export const CustomPlaceholder: Story = {
  args: {
    placeholder: "Choose a pet type",
    placeholderImage: dogIcon,
  },
};
