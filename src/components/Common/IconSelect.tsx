import {
  Select,
  MenuItem,
  Avatar,
  Box,
  FormControl,
  FormHelperText,
  type SxProps,
  type Theme,
} from "@mui/material";
import { useMemo } from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import type { IconSelectOption } from "../../utills/types";

export type IconSelectProps<TFieldValues extends FieldValues = FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  options: IconSelectOption[];
  placeholder: string;
  placeholderImage: string;
  placeholderValue?: string;
  avatarSize?: number;
  color?: "primary" | "secondary";
  size?: "small" | "medium";
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
  error?: boolean;
  helperText?: string;
  className?: string;
};

const PLACEHOLDER_VALUE = "select-option";

export default function IconSelect<
  TFieldValues extends FieldValues = FieldValues,
>({
  control,
  name,
  options,
  placeholder,
  placeholderImage,
  placeholderValue,
  avatarSize = 24,
  color = "primary",
  size = "medium",
  fullWidth = false,
  className,
  sx,
  error = false,
  helperText,
}: IconSelectProps<TFieldValues>) {
  const effectivePlaceholderValue = placeholderValue ?? PLACEHOLDER_VALUE;

  const mergedOptions = useMemo(
    () => [
      {
        label: placeholder,
        value: effectivePlaceholderValue,
        image: placeholderImage,
      },
      ...options,
    ],
    [options, placeholder, placeholderImage, effectivePlaceholderValue],
  );

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={effectivePlaceholderValue as any}
      render={({ field, fieldState }) => (
        <FormControl
          size={size}
          fullWidth={fullWidth}
          sx={sx}
          error={!!fieldState.error || error}
        >
          <Select
            inputRef={field.ref}
            value={field.value ?? effectivePlaceholderValue}
            onChange={(e) => field.onChange(e.target.value)}
            color={color}
            size={size}
            className={className}
            displayEmpty
            renderValue={(selected) => {
              const option = mergedOptions.find(
                (opt) => opt.value === selected,
              );

              if (!option) return placeholder;

              return (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Avatar
                    src={option.image}
                    alt={option.label}
                    sx={{ width: avatarSize, height: avatarSize }}
                    variant="rounded"
                  />
                  {option.label}
                </Box>
              );
            }}
          >
            {mergedOptions.map((option) => (
              <MenuItem
                key={option.value}
                value={option.value}
                disabled={option.value === effectivePlaceholderValue}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Avatar
                    src={option.image}
                    alt={option.label}
                    sx={{ width: avatarSize, height: avatarSize }}
                    variant="rounded"
                  />
                  {option.label}
                </Box>
              </MenuItem>
            ))}
          </Select>

          {(fieldState.error?.message ?? helperText) && (
            <FormHelperText>
              {fieldState.error?.message ?? helperText}
            </FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
}
