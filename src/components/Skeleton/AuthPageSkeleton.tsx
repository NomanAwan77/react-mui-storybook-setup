import { Box, Skeleton } from "@mui/material";

export default function AuthPageSkeleton() {
  return (
    <Box sx={{ p: 4, minHeight: "100vh" }}>
      <Skeleton variant="text" width={220} height={48} />
      <Skeleton variant="rectangular" sx={{ mt: 2, borderRadius: 2 }} height={56} />
      <Skeleton variant="rectangular" sx={{ mt: 2, borderRadius: 2 }} height={56} />
      <Skeleton variant="rectangular" sx={{ mt: 3, borderRadius: 100 }} height={46} />
    </Box>
  );
}
