import Modal from "@mui/material/Modal";

interface ModalComponentProps {
  open: boolean;
  handleClose: () => void;
  body: React.ReactElement;
}

const ModalComponent = ({ open, handleClose, body }: ModalComponentProps) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      {body}
    </Modal>
  );
};

export default ModalComponent;
