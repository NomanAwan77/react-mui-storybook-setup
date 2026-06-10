import type { Meta, StoryObj } from "@storybook/react-vite";
import { Typography } from "@mui/material";
import Card from "../components/Common/Card";

const meta = {
  title: "Common/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    children: <Typography>Card content</Typography>,
  },
  argTypes: {
    rounded: {
      control: "select",
      options: ["none", "small", "medium", "large", "full"],
      description: "Controls border-radius. small (8px) is the default.",
    },
    elevation: { control: "number" },
    variant: {
      control: "select",
      options: ["elevation", "outlined"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    rounded: "small",
  },
};

export const RoundedNone: Story = {
  args: {
    rounded: "none",
  },
};

export const RoundedSmall: Story = {
  args: {
    rounded: "small",
  },
};

export const RoundedMedium: Story = {
  args: {
    rounded: "medium",
  },
};

export const RoundedLarge: Story = {
  args: {
    rounded: "large",
  },
};

export const RoundedFull: Story = {
  args: {
    rounded: "full",
  },
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    rounded: "small",
  },
};

export const WithRichContent: Story = {
  args: {
    rounded: "small",
    children: (
      <>
        <Typography variant="h4">Card Title</Typography>
        <Typography variant="body2" color="text.secondary">
          Supporting detail text that describes the card content.
        </Typography>
      </>
    ),
  },
};
