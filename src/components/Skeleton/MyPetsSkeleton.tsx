import { Box, Skeleton } from "@mui/material";

export default function MyPetsSkeleton() {
  return (
    <Box sx={{ p: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Skeleton variant="text" width={180} height={50} />
        <Skeleton variant="rectangular" width={120} height={42} sx={{ borderRadius: 100 }} />
      </Box>
      <Skeleton variant="rectangular" sx={{ mt: 2, borderRadius: 2 }} height={420} />
    </Box>
  );
}
