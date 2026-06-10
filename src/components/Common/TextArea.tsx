import { TextField, type TextFieldProps } from "@mui/material";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

export type TextAreaProps<TFieldValues extends FieldValues = FieldValues> =
  TextFieldProps & {
    control?: Control<TFieldValues>;
    name?: FieldPath<TFieldValues>;
  };

const TEXTAREA_ROOT_CLASS = "MuiTextArea-root";

export default function TextArea<TFieldValues extends FieldValues = FieldValues>({
  control,
  name,
  minRows = 4,
  className,
  ...props
}: TextAreaProps<TFieldValues>) {
  const rootClassName = className
    ? `${TEXTAREA_ROOT_CLASS} ${className}`.trim()
    : TEXTAREA_ROOT_CLASS;

  if (control && name) {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <TextField
            variant="outlined"
            multiline
            minRows={minRows}
            className={rootClassName}
            {...props}
            {...field}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />
    );
  }

  return (
    <TextField
      variant="outlined"
      multiline
      minRows={minRows}
      className={rootClassName}
      {...props}
    />
  );
}
