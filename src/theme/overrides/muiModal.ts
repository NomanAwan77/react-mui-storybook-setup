import type { Theme } from "@mui/material/styles";

const MuiModal = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {},
    backdrop: {
      backgroundColor: _palette?.black?.dark ?? "rgba(0, 0, 0, 0.25)",
    },
  },
});

export default MuiModal;
