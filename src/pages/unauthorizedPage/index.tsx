import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CommonButton from "../../components/Common/Button";
import logo from "../../assets/image/logo.svg";
import bgimg from "../../assets/image/bg-image.png";
import ROUTES from "../../utills/routesConstant";

const UnauthorizedPage = () => {
    const navigate = useNavigate();

    const handleGoToDashboard = () => {
        navigate(ROUTES.DASHBOARD, { replace: true });
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "creme.main",
                backgroundImage: `url(${bgimg})`,
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                px: 2,
                py: 4,
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: 420,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 2.5,
                    textAlign: "center",
                }}
            >
                <Box
                    component="img"
                    src={logo}
                    alt="Sample Logo"
                    sx={{ height: 48, mb: 1 }}
                />
                <Typography
                    variant="h2"
                    sx={{
                        color: "primary.main",
                        fontSize: { xs: 56, sm: 72 },
                        lineHeight: 1,
                    }}
                >
                    403
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography variant="h3" color="secondary.main">
                        Access denied
                    </Typography>
                    <Typography variant="body1">
                        You do not have permission to view this page.
                    </Typography>
                </Box>
                <CommonButton
                    color="primary"
                    onClick={handleGoToDashboard}
                    sx={{
                        mt: 1,
                        px: 4,
                        py: 1.25,
                        textTransform: "uppercase",
                        letterSpacing: 1.4,
                    }}
                    variant="contained"
                >
                    Back to dashboard
                </CommonButton>
            </Box>
        </Box>
    );
};

export default UnauthorizedPage;
