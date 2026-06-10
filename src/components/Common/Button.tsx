import {
  Button as MuiButton,
  type ButtonProps as MuiButtonProps,
} from "@mui/material";

export default function Button({ children, ...rest }: MuiButtonProps) {
  return <MuiButton {...rest}>{children}</MuiButton>;
}
