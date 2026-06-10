import type { Theme } from "@mui/material/styles";

const actionCard = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      position: "relative",
      // flex: 1,
      minHeight: 113,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      justifyContent: "flex-end",
      padding: "16px",
      cursor: "pointer",
      border: "none",
      textAlign: "left",
      boxShadow: "0px 2px 3px 0px rgba(0,0,0,0.25)",
    },
    iconWrapper: {
      position: "absolute",
      top: 13,
      right: 18,
      width: 35,
      height: 35,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      "& svg": { width: "100%", height: "auto" },
    },
    label: {
      "&.MuiTypography-root": {
        fontWeight: 700,
        maxWidth: "70%",
        color: _palette.creme.main,
      },
    },
  },
});

export default actionCard;
