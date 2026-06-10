import {
  Switch as MuiSwitch,
  type SwitchProps as MuiSwitchProps,
} from "@mui/material";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

export type SwitchSize = "small" | "medium" | "large";
export type SwitchColor = "primary" | "secondary";

export type SwitchProps<TFieldValues extends FieldValues = FieldValues> = Omit<
  MuiSwitchProps,
  "size" | "color"
> & {
  size?: SwitchSize;
  color?: SwitchColor;
  control?: Control<TFieldValues>;
  name?: FieldPath<TFieldValues>;
};

export default function Switch<TFieldValues extends FieldValues = FieldValues>({
  size = "medium",
  color = "secondary",
  control,
  name,
  ...props
}: SwitchProps<TFieldValues>) {
  if (control && name) {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <MuiSwitch
            size={size as MuiSwitchProps["size"]}
            color={color}
            checked={!!field.value}
            onChange={(e) => field.onChange(e.target.checked)}
            onBlur={field.onBlur}
            ref={field.ref}
            {...props}
          />
        )}
      />
    );
  }

  return (
    <MuiSwitch size={size as MuiSwitchProps["size"]} color={color} {...props} />
  );
}
