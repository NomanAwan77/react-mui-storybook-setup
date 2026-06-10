import type { Theme } from "@mui/material/styles";

const MuiTab = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      minHeight: 0,
      textTransform: "none",
      fontWeight: 500,
      color: _palette.secondary.main,
      "&.Mui-selected": {
        color: _palette.primary.main,
        fontWeight: 700,
      },
    },
  },
});

export default MuiTab;
