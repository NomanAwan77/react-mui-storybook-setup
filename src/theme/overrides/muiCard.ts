import type { Theme } from "@mui/material/styles";
const MuiCard = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      display: "flex",
      padding: "8px",
      alignItems: "center",
      flexDirection: "column",
      gap: "4px",
      backgroundColor: _palette?.white?.main,
      boxShadow: `0 2px 3px 0 ${_palette?.black?.dark}`,
    },
  },
});

export default MuiCard;
