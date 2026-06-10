import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Avatar, Button } from "@mui/material";
import Dropdown from "../components/Common/Dropdown";
import type { DropdownItem } from "../components/Common/Dropdown";

const meta = {
  title: "Common/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  argTypes: {
    anchorOrigin: { control: false },
    transformOrigin: { control: false },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultItems: DropdownItem[] = [
  { label: "Edit Profile", onClick: fn() },
  { label: "Notification Settings", onClick: fn() },
  { label: "Change Password", onClick: fn() },
  { label: "Log Out", onClick: fn(), variant: "primary" },
];

export const WithButtonTrigger: Story = {
  args: {
    trigger: <Button variant="contained">Open menu</Button>,
    items: defaultItems,
  },
};

export const WithAvatarTrigger: Story = {
  args: {
    trigger: (
      <Avatar
        sx={{ width: 78, height: 78 }}
        src="https://mui.com/static/images/avatar/1.jpg"
      />
    ),
    items: defaultItems,
  },
};

export const WithCustomItems: Story = {
  args: {
    trigger: <Button variant="outlined">Options</Button>,
    items: [
      { label: "Option A", onClick: fn() },
      { label: "Option B", onClick: fn() },
      { label: "Danger", onClick: fn(), variant: "primary" },
    ],
  },
};

export const AnchorBottomLeft: Story = {
  args: {
    trigger: <Button variant="contained">Menu (bottom-left)</Button>,
    items: defaultItems,
    anchorOrigin: { vertical: "bottom", horizontal: "left" },
    transformOrigin: { vertical: "top", horizontal: "left" },
  },
};
