import { NavLink, useNavigate } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import ROUTES from "../../utills/routesConstant";
import { HomeIcon, PetIcon, PaymentIcon, LogoutIcon } from "../../assets/icon";
import { useStyles } from "./sidenav.styles";
import Button from "../../components/Common/Button";
import { useUserContext } from "../../context/userContext";

const menuItems = [
  { label: "HOME", path: ROUTES.DASHBOARD, Icon: HomeIcon },
  { label: "DEMO", path: ROUTES.LOGIN, Icon: PetIcon },
  { label: "STORYBOOK", path: ROUTES.DASHBOARD, Icon: PaymentIcon },
];

const Sidebar = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const { logout } = useUserContext();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <Box component="nav" className={classes.root}>
      <Box className={classes.navList}>
        {menuItems.map(({ label, path, Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === ROUTES.DASHBOARD}
            className={classes.navItem}
            style={{ textDecoration: "none" }}
          >
            <Box className={classes.navItemIcon}>
              <Icon />
            </Box>
            <Typography className={classes.navItemLabel}>{label}</Typography>
          </NavLink>
        ))}
      </Box>
      <Button aria-label="Log out" onClick={handleLogout} variant="text">
        <LogoutIcon />
      </Button>
    </Box>
  );
};

export default Sidebar;
