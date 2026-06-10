import type { Theme } from "@mui/material/styles";

const MuiMenu = ({ _palette }: { _palette: Theme["palette"] }) => {
  void _palette;

  return {
    styleOverrides: {
      paper: {
        borderRadius: 10,
        boxShadow: "0px 2px 3px 0px rgba(0,0,0,0.25)",
        minWidth: 200,
        maxWidth: 303,
      },
      list: {
        padding: 0,
      },
    },
  };
};

const MuiMenuItem = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      minHeight: 55,
      fontSize: "14px",
      fontWeight: 500,
      color: _palette.secondary.main,
      "@media (min-width:600px)": {
        minHeight: 55,
      },
      "&.dropdown-item-primary": {
        color: _palette.primary.main,
      },
    },
  },
});

export default MuiMenu;
export { MuiMenuItem };
