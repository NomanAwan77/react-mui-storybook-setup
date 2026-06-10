import { makeStyles } from "@mui/styles";
import type { Theme } from "@mui/material/styles";

export const useStyles = makeStyles((theme: Theme) => ({
  root: {
    minHeight: "100%",
  },

  topRow: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: theme.spacing(2),
    marginBottom: theme.spacing(4),
  },

  greetingStack: {
    // marginBottom: theme.spacing(4),
  },

  greeting: {
    "&.MuiTypography-root": {
      fontFamily: "Kathya Regular",
      color: theme.palette.secondary?.main,
      fontWeight: 400,
      fontSize: 48,
      lineHeight: "100%",
      [theme.breakpoints.up("sm")]: {
        fontSize: 72,
      },
      [theme.breakpoints.up("md")]: {
        fontSize: 96,
      },
    },
  },

  actionCardsWrap: {
    display: "flex",
    gap: theme.spacing(1),
    minWidth: 0,
  },

  sectionCardsGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing(3),
  },
  invoicesAndBalanceWrap: {
    display: "flex",
    flexDirection: "column",
    gap: theme.spacing(3),
    maxWidth: 386,
    width: "100%",
  },
}));
