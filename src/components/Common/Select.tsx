import {
  FormControl,
  Select as MuiSelect,
  MenuItem,
  InputLabel,
  FormHelperText,
  type SelectProps as MuiSelectProps,
  type SxProps,
  type Theme,
} from "@mui/material";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

export type SelectOption = {
  label: string;
  value: string | number;
};

export type SelectColor = "primary" | "secondary";
export type SelectSize = "small" | "medium";

export type SelectProps<TFieldValues extends FieldValues = FieldValues> = Omit<
  MuiSelectProps,
  "color" | "size"
> & {
  color?: SelectColor;
  size?: SelectSize;
  label?: string;
  errorMessage?: string;
  helperText?: string;
  fullWidth?: boolean;
  options?: SelectOption[];
  sx?: SxProps<Theme>;
  control?: Control<TFieldValues>;
  name?: FieldPath<TFieldValues>;
};

export default function Select<TFieldValues extends FieldValues = FieldValues>({
  label,
  options = [],
  fullWidth = false,
  helperText,
  errorMessage,
  color = "secondary",
  size = "medium",
  children,
  sx,
  id,
  control,
  name,
  ...props
}: SelectProps<TFieldValues>) {
  const labelId = label ? `${id ?? "select"}-label` : undefined;

  const renderSelect = (field?: { value: unknown; onChange: (e: unknown) => void; onBlur: () => void; ref: React.Ref<unknown> }, fieldError?: string) => (
    <FormControl fullWidth={fullWidth} size={size} error={!!(fieldError ?? errorMessage)} sx={sx}>
      {label && (
        <InputLabel id={labelId} color={color}>
          {label}
        </InputLabel>
      )}
      <MuiSelect
        labelId={labelId}
        label={label}
        color={color}
        size={size}
        id={id}
        {...(field ?? {})}
        {...props}
      >
        {children ??
          options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
      </MuiSelect>
      {(fieldError ?? errorMessage ?? helperText) && (
        <FormHelperText>{fieldError ?? errorMessage ?? helperText}</FormHelperText>
      )}
    </FormControl>
  );

  if (control && name) {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => renderSelect(field, fieldState.error?.message)}
      />
    );
  }

  return renderSelect();
}
