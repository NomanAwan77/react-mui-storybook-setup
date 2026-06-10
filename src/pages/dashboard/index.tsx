import { Box, Paper, Stack, Typography } from "@mui/material";
import { useUserContext } from "../../context/userContext";

const DashboardPage = () => {
  const { user } = useUserContext();

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 4, borderRadius: 3 }}>
        <Stack spacing={1.5}>
          <Typography variant="overline" color="text.secondary">
            Demo dashboard
          </Typography>
          <Typography variant="h4" fontWeight={700}>
            Hello world
          </Typography>
          <Typography color="text.secondary">
            Welcome {user?.firstName ?? "there"}. This starter keeps the MUI + Storybook pieces clean and ready to extend.
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
};

export default DashboardPage;
