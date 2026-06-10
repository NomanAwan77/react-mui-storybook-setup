import { makeStyles } from "@mui/styles";
import type { Theme } from "@mui/material/styles";

export const HEADER_HEIGHT_PX = 124;

export const useStyles = makeStyles((theme: Theme) => ({
  root: {
    height: HEADER_HEIGHT_PX,
    minHeight: HEADER_HEIGHT_PX,
    backgroundColor: theme.palette.secondary?.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: theme.spacing(4),
    paddingRight: theme.spacing(4),
    flexShrink: 0,
  },

  logoWrapper: {
    display: "flex",
    alignItems: "center",
  },

  logo: {
    height: 60,
    width: "auto",
    maxWidth: 249,
  },

  profileAvatar: {
    width: 78,
    height: 78,
  },
  actionsWrap: {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(2),
  },
}));
