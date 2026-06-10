import { Box, Skeleton } from "@mui/material";

export default function NotificationsSkeleton() {
  return (
    <Box sx={{ p: 2 }}>
      <Skeleton variant="text" width={200} height={48} />
      <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Skeleton variant="rectangular" height={68} sx={{ borderRadius: 2 }} />
        <Skeleton variant="rectangular" height={68} sx={{ borderRadius: 2 }} />
        <Skeleton variant="rectangular" height={68} sx={{ borderRadius: 2 }} />
      </Box>
    </Box>
  );
}
