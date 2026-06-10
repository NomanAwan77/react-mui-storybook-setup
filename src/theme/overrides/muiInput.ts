import type { Theme } from "@mui/material/styles";

export const MuiTextField = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      width: "100%",
      height: "100%",
      "& .MuiInputBase-input": {
        color: _palette?.secondary?.main,
        "&.MuiInputBase-inputSizeSmall": {
          fontSize: 16,
          lineHeight: "24px",
          padding: "12px 22px ",
        },
      },
      "& .MuiOutlinedInput-root": {
        "& .MuiOutlinedInput-notchedOutline": {
          color: _palette?.secondary.main,
          borderRadius: "50px",
          border: `2px solid ${_palette.secondary.main}`,
        },

        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: _palette?.secondary?.light,
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: _palette?.secondary?.light,
        },

        "&.Mui-error .MuiOutlinedInput-notchedOutline": {
          border: `1px solid ${_palette?.error?.main}`,
        },

        "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
          borderColor: _palette?.gray.main,
        },

        "& + .MuiFormHelperText-root": {
          fontSize: 14,
          lineHeight: "20px",
          marginTop: "6px",
          color: _palette?.secondary?.light,
        },

        "& + .MuiFormHelperText-root.Mui-error": {
          color: _palette?.error?.main,
        },
      },
    },
  },
});

export const MuiInput = () => ({
  defaultProps: {
    variant: "outlined",
  },
  styleOverrides: {
    root: {
      borderRadius: "250px",

      "& .MuiOutlinedInput-notchedOutline": {
        // borderColor: _palette?.secondary?.main,
      },

      // "&:hover .MuiOutlinedInput-notchedOutline": {
      //   borderColor: _palette?.secondary?.main,
      // },
    },
  },
});
