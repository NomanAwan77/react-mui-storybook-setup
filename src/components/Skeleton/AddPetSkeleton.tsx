import { Box, Skeleton } from "@mui/material";

export default function AddPetSkeleton() {
  return (
    <Box sx={{ p: 2 }}>
      <Skeleton variant="text" width={160} height={44} />
      <Skeleton variant="text" width={260} height={30} />
      <Skeleton variant="rectangular" sx={{ mt: 2, borderRadius: 2 }} height={460} />
    </Box>
  );
}
