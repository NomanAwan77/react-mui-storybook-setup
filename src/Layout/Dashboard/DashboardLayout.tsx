import { Box } from "@mui/material";
import Sidebar from "../Sidenav/Sidebar";
import Header from "../Header/Header";
import { useStyles } from "./layout.styles";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const classes = useStyles();
  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        flexDirection: "column",
      }}
    >
      <Header />
      <Box sx={{ flex: 1, display: "flex", flexDirection: "row" }}>
        <Sidebar />
        <Box component="main" className={classes.dashboardContent}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
