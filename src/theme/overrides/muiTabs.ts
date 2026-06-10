import type { Theme } from "@mui/material/styles";

const MuiTabs = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      minHeight: 0,
    },
    indicator: {
      backgroundColor: _palette.primary.main,
      height: 2,
      borderRadius: 999,
    },
  },
});

export default MuiTabs;
