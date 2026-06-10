import { AppBar, Avatar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../../context/userContext";
import ROUTES from "../../utills/routesConstant";

export default function Header() {
  const navigate = useNavigate();
  const { logout, user } = useUserContext();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
        <Box>
          <Typography variant="h6" fontWeight={700}>
            MUI Storybook Starter
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.email ?? "demo@example.com"}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar sx={{ width: 40, height: 40 }}>
            {user?.firstName?.[0] ?? "D"}
          </Avatar>
          <Button variant="outlined" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
