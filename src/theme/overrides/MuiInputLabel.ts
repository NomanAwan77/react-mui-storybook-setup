import type { Theme } from "@mui/material/styles";
const MuiInputLabel = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      fontSize: "14px",
      fontWeight: 500,
      color: _palette?.secondary?.main,
      "&.Mui-focused": {
        color: _palette?.secondary?.main,
      },
      "&.MuiInputLabel-shrink": {
        color: _palette?.secondary?.main,
      },
    },
  },
});

export default MuiInputLabel;
