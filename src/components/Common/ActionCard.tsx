import { Box, Typography, useTheme } from "@mui/material";
import Card from "./Card";

export type ActionCardVariant = "primary" | "primaryLight";

export type ActionCardProps = {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  variant?: ActionCardVariant;
};

export default function ActionCard({
  label,
  icon,
  onClick,
  variant = "primary",
}: ActionCardProps) {
  const theme = useTheme();
  const overrides = theme.components?.ActionCard?.styleOverrides;
  const isPrimary = variant === "primary";

  return (
    <Card
      onClick={onClick}
      rounded="medium"
      sx={[
        overrides?.root ?? {},
        { maxWidth: "200px" },
        {
          bgcolor: isPrimary ? "primary.main" : "primary.light",
          color: "primary.contrastText",
          "&:hover": {
            bgcolor: isPrimary ? "primary.light" : "primary.main",
          },
        },
      ]}
    >
      {icon && <Box sx={overrides?.iconWrapper ?? {}}>{icon}</Box>}
      <Typography sx={overrides?.label ?? {}} variant="body1">
        {label}
      </Typography>
    </Card>
  );
}
