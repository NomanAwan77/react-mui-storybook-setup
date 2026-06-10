import { makeStyles } from "@mui/styles";
import type { Theme } from "@mui/material/styles";
import { HEADER_HEIGHT_PX } from "../Header/header.styles";

export const useStyles = makeStyles((theme: Theme) => ({
  dashboardLayout: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },
  dashboardContent: {
    flex: 1,
    minWidth: 0,
    padding: theme.spacing(5, 4),
    backgroundColor: theme.palette.background?.default ?? theme.palette.grey[50],
    backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.92), rgba(245,247,250,0.98))",
    height: "100%",
    maxHeight: `calc(100vh - ${HEADER_HEIGHT_PX}px)`,
    overflowY: "auto",
  },
}));
