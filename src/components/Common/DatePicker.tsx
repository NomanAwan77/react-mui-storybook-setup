import { type TextFieldProps } from "@mui/material";
import { DatePicker as MuiDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { type Dayjs } from "dayjs";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

type DatePickerValue = string;
export type DatePickerVariant = "outlined" | "filled";
export type DatePickerColor = "primary" | "secondary";

export type DatePickerProps<TFieldValues extends FieldValues = FieldValues> = {
  label?: string;
  placeholder?: string;
  variant?: DatePickerVariant;
  color?: DatePickerColor;
  disabled?: boolean;
  minDate?: Dayjs;
  maxDate?: Dayjs;
  control?: Control<TFieldValues>;
  name?: FieldPath<TFieldValues>;
  value?: DatePickerValue;
  onChange?: (value: DatePickerValue) => void;
  slotProps?: {
    textField?: TextFieldProps;
  };
};

const DISPLAY_FORMAT = "MMM D, YYYY";
const STORE_FORMAT = "YYYY-MM-DD";

function toDayjsValue(value?: DatePickerValue) {
  if (!value) return null;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed : null;
}

function toStoreValue(value: Dayjs | null) {
  return value ? value.format(STORE_FORMAT) : "";
}

export default function DatePicker<
  TFieldValues extends FieldValues = FieldValues,
>({
  control,
  name,
  value,
  onChange,
  label,
  variant = "outlined",
  color = "secondary",
  disabled,
  minDate,
  maxDate,
  slotProps,
}: DatePickerProps<TFieldValues>) {
  const renderDatePicker = (
    pickerValue?: DatePickerValue,
    pickerOnChange?: (value: DatePickerValue) => void,
    helperText?: string,
    hasError?: boolean,
  ) => (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <MuiDatePicker
        value={toDayjsValue(pickerValue)}
        onChange={(newValue) => pickerOnChange?.(toStoreValue(newValue))}
        format={DISPLAY_FORMAT}
        label={label}
        disabled={disabled}
        minDate={minDate}
        maxDate={maxDate}
        slotProps={{
          textField: {
            fullWidth: true,
            size: "small",
            variant,
            color,
            error: hasError,
            helperText,
            ...slotProps?.textField,
          } as any,
        }}
      />
    </LocalizationProvider>
  );

  if (control && name) {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) =>
          renderDatePicker(
            (field.value as DatePickerValue) ?? "",
            field.onChange,
            fieldState.error?.message,
            !!fieldState.error,
          )
        }
      />
    );
  }

  return renderDatePicker(value, onChange);
}
