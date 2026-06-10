import { TextField, type TextFieldProps } from "@mui/material";
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";

export type InputProps<TFieldValues extends FieldValues = FieldValues> = TextFieldProps & {
  control?: Control<TFieldValues>;
  name?: FieldPath<TFieldValues>;
};

export default function Input<TFieldValues extends FieldValues = FieldValues>({
  control,
  name,
  ...props
}: InputProps<TFieldValues>) {
  if (control && name) {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <TextField
            variant="outlined"
            {...props}
            {...field}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />
    );
  }

  return <TextField variant="outlined" {...props} />;
}
