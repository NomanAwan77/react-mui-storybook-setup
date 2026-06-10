import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import ModalComponent from "../components/Common/Modal";

const meta = {
  title: "Common/Modal",
  component: ModalComponent,
  tags: ["autodocs"],
  args: {
    handleClose: fn(),
  },
  argTypes: {
    open: {
      control: "boolean",
      description: "Whether the modal is open",
    },
  },
  decorators: [
    (Story) => (
      <Box sx={{ minHeight: 200 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof ModalComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

const SampleModalBody = ({ onClose }: { onClose: () => void }) => (
  <Box
    sx={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: "100%",
      maxWidth: 400,
      bgcolor: "creme.main",
      borderRadius: "20px",
      boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.2)",
      p: 3,
    }}
  >
    <Typography
      id="modal-modal-title"
      variant="h3"
      color="secondary"
      sx={{ mb: 2 }}
    >
      Modal Title
    </Typography>
    <Typography id="modal-modal-description" variant="body2" sx={{ mb: 2 }}>
      This is the modal body content. You can put any content here.
    </Typography>
    <Button variant="contained" color="secondary" onClick={onClose}>
      Close
    </Button>
  </Box>
);

export const Default: Story = {
  args: {
    open: true,
    body: <SampleModalBody onClose={() => {}} />,
  },
};

export const WithOpenClose: Story = {
  args: {
    open: false,
    body: <SampleModalBody onClose={() => {}} />,
  },
  render: function WithOpenCloseRender() {
    const [open, setOpen] = useState(false);
    const handleClose = () => setOpen(false);
    const ModalBody = () => <SampleModalBody onClose={handleClose} />;
    return (
      <>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Open Modal
        </Button>
        <ModalComponent
          open={open}
          handleClose={handleClose}
          body={<ModalBody />}
        />
      </>
    );
  },
};
