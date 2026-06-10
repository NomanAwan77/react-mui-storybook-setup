import type { Theme } from "@mui/material/styles";

const MuiPickersDay = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      color: _palette.secondary.main,
      fontWeight: 500,
      "&.Mui-selected": {
        backgroundColor: _palette.primary.main,
        color: _palette.creme.main,
      },
      "&.Mui-selected:hover": {
        backgroundColor: _palette.primary.light,
      },
    },
  },
});

const MuiPickersCalendarHeader = ({
  _palette,
}: {
  _palette: Theme["palette"];
}) => ({
  styleOverrides: {
    label: {
      color: _palette.primary.main,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      fontWeight: 700,
    },
    switchViewButton: {
      color: _palette.primary.main,
    },
  },
});

const MuiDayCalendar = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    weekDayLabel: {
      color: _palette.secondary.main,
      fontWeight: 700,
    },
  },
});

const MuiPickersTextField = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      "& .MuiPickersInputBase-root": {
        color: _palette.secondary.main,
        "&.MuiPickersInputBase-inputSizeSmall": {
          "& .MuiPickersSectionList-root": {
            fontSize: 16,
            lineHeight: "24px",
            padding: "12px 0px",
          },
        },
      },
      "& .MuiInputBase-colorPrimary .MuiInputBase-input": {
        color: _palette.primary.main,
      },
      "& .MuiInputBase-colorPrimary .MuiSvgIcon-root": {
        color: _palette.primary.main,
      },
    },
  },
});

const MuiPickersOutlinedInput = ({
  _palette,
}: {
  _palette: Theme["palette"];
}) => ({
  styleOverrides: {
    root: {
      borderRadius: "50px",
      color: _palette.secondary.main,

      "& .MuiPickersOutlinedInput-notchedOutline": {
        border: `2px solid ${_palette.secondary.main}`,
        borderRadius: "50px",
      },
      "&.MuiInputBase-colorPrimary .MuiPickersOutlinedInput-notchedOutline": {
        borderColor: _palette.primary.main,
      },
      "&:hover .MuiPickersOutlinedInput-notchedOutline": {
        borderColor: _palette.secondary.light,
      },
      "&.MuiInputBase-colorPrimary:hover .MuiPickersOutlinedInput-notchedOutline":
        {
          borderColor: _palette.primary.light,
        },
      "&.Mui-focused .MuiPickersOutlinedInput-notchedOutline": {
        borderColor: _palette.secondary.light,
      },
      "&.MuiInputBase-colorPrimary.Mui-focused .MuiPickersOutlinedInput-notchedOutline":
        {
          borderColor: _palette.primary.light,
        },
      "&.Mui-error .MuiPickersOutlinedInput-notchedOutline": {
        border: `1px solid ${_palette.error.main}`,
      },
      "&.Mui-disabled .MuiPickersOutlinedInput-notchedOutline": {
        borderColor: _palette.gray.main,
      },
      "& .MuiSvgIcon-root": {
        color: _palette.secondary.main,
      },
      "&.MuiInputBase-colorPrimary .MuiSvgIcon-root": {
        color: _palette.primary.main,
      },
    },
  },
});

const MuiPickersFilledInput = ({
  _palette,
}: {
  _palette: Theme["palette"];
}) => ({
  styleOverrides: {
    root: {
      borderRadius: "50px",
      backgroundColor: "transparent",
      border: `2px solid ${_palette.secondary.main}`,
      "&.MuiInputBase-colorPrimary": {
        borderColor: _palette.primary.main,
      },
      "&:before, &:after": {
        display: "none",
      },
      "&:hover": {
        backgroundColor: "transparent",
        borderColor: _palette.secondary.light,
      },
      "&.MuiInputBase-colorPrimary:hover": {
        borderColor: _palette.primary.light,
      },
      "&.Mui-focused": {
        backgroundColor: "transparent",
        borderColor: _palette.secondary.light,
      },
      "&.MuiInputBase-colorPrimary.Mui-focused": {
        borderColor: _palette.primary.light,
      },
      "&.Mui-error": {
        borderColor: _palette.error.main,
      },
      "&.Mui-disabled": {
        borderColor: _palette.gray.main,
      },
      "& .MuiInputBase-input": {
        color: _palette.secondary.main,
        "&.MuiInputBase-inputSizeSmall": {
          padding: "12px 22px",
          fontSize: 16,
          lineHeight: "24px",
        },
      },
      "& .MuiSvgIcon-root": {
        color: _palette.secondary.main,
      },
      "&.MuiInputBase-colorPrimary .MuiSvgIcon-root": {
        color: _palette.primary.main,
      },
    },
  },
});

export {
  MuiPickersDay,
  MuiPickersCalendarHeader,
  MuiDayCalendar,
  MuiPickersTextField,
  MuiPickersOutlinedInput,
  MuiPickersFilledInput,
};
