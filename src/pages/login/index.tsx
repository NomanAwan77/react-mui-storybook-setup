import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";
import { useUserContext } from "../../context/userContext";
import ROUTES from "../../utills/routesConstant";

const LoginPage = () => {
    const navigate = useNavigate();
    const { isAuthenticated, setToken, setUser } = useUserContext();
    const [email, setEmail] = useState("demo@example.com");
    const [password, setPassword] = useState("demo");

    useEffect(() => {
        if (isAuthenticated) {
            navigate(ROUTES.DASHBOARD, { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setUser({
            firstName: "Demo",
            lastName: "User",
            email,
            phone: "+1 555 0100",
            exponentJobTitle: "Storybook Starter",
            exponentLocation: "Local Demo",
        });
        setToken("demo-token");
        navigate(ROUTES.DASHBOARD, { replace: true });
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "grid",
                placeItems: "center",
                bgcolor: "background.default",
                p: 3,
            }}
        >
            <Card sx={{ width: "100%", maxWidth: 420 }}>
                <CardContent>
                    <Stack spacing={2}>
                        <Box>
                            <Typography variant="h5" fontWeight={700}>
                                MUI Storybook Starter
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Use any email/password to enter the demo dashboard.
                            </Typography>
                        </Box>

                        <Box component="form" onSubmit={handleSubmit} noValidate>
                            <Stack spacing={2}>
                                <TextField
                                    label="Email"
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    fullWidth
                                />
                                <TextField
                                    label="Password"
                                    type="password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    fullWidth
                                />
                                <Button type="submit" variant="contained" fullWidth>
                                    Sign in
                                </Button>
                            </Stack>
                        </Box>
                    </Stack>
                </CardContent>
            </Card>
        </Box>
    );
};

export default LoginPage;
