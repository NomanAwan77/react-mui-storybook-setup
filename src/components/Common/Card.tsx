import { Card as MuiCard, type CardProps as MuiCardProps } from "@mui/material";

export type CardRounded = "none" | "small" | "medium" | "large" | "full";

export type CardProps = MuiCardProps & {
  rounded?: CardRounded;
};

const borderRadiusMap: Record<CardRounded, string> = {
  none: "0px",
  small: "8px",
  medium: "20px",
  large: "32px",
  full: "9999px",
};

export default function Card({
  rounded = "small",
  children,
  sx,
  ...props
}: CardProps) {
  return (
    <MuiCard
      sx={[
        { borderRadius: borderRadiusMap[rounded] },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    >
      {children}
    </MuiCard>
  );
}
