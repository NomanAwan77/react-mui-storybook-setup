import { Box, Skeleton } from "@mui/material";

export default function DashboardPageSkeleton() {
  return (
    <Box sx={{ p: 2 }}>
      <Skeleton variant="text" width={280} height={70} />
      <Box sx={{ display: "flex", gap: 2, mt: 1, flexWrap: "wrap" }}>
        <Skeleton variant="rectangular" width={220} height={110} sx={{ borderRadius: 3 }} />
        <Skeleton variant="rectangular" width={220} height={110} sx={{ borderRadius: 3 }} />
      </Box>
      <Box sx={{ display: "flex", gap: 3, mt: 3, flexWrap: "wrap" }}>
        <Skeleton variant="rectangular" width={385} height={310} sx={{ borderRadius: 3 }} />
        <Skeleton variant="rectangular" width={386} height={310} sx={{ borderRadius: 3 }} />
      </Box>
    </Box>
  );
}
