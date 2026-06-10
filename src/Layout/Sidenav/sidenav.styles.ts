import { makeStyles } from "@mui/styles";
import type { Theme } from "@mui/material/styles";

const NAV_ITEM_HEIGHT = 85;
export const SIDEBAR_WIDTH_PX = 120;

export const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: SIDEBAR_WIDTH_PX,
    backgroundColor: theme.palette.nightBlue?.main,
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    paddingBottom: "29px",
  },

  navList: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },

  navItem: {
    height: NAV_ITEM_HEIGHT,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing(1),
    padding: "6px 17px",
    textDecoration: "none",
    color: theme.palette.creme?.main,
    transition: "background-color 0.2s, color 0.2s",
    "&:hover": {
      backgroundColor: "rgba(239, 232, 226, 0.08)",
      color: theme.palette.creme?.main,
    },
    "&.active": {
      backgroundColor: theme.palette.creme?.main,
      color: theme.palette.primary?.main,
      "& svg": {
        "& path": {
          fill: theme.palette.primary?.main,
        },
      },
    },
    "&.active $navItemLabel": {
      color: theme.palette.primary?.main,
    },
  },

  navItemIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "& svg": {
      width: 34,
      height: "auto",
      maxHeight: 36,
    },
  },

  navItemLabel: {
    "&.MuiTypography-root": {
      color: theme.palette.creme?.main,
      fontWeight: 700,
      fontSize: "12px",
      letterSpacing: "1.8px",
      lineHeight: 1,
    },
  },

  logoutWrapper: {
    padding: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  logoutIcon: {
    width: 35,
    height: 36,
    cursor: "pointer",
    opacity: 0.9,
    "&:hover": {
      opacity: 1,
    },
  },
}));
