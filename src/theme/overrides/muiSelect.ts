import type { Theme } from "@mui/material/styles";
const MuiSelect = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      borderRadius: "50px",

      "& .MuiOutlinedInput-notchedOutline": {
        border: `2px solid ${_palette.secondary.main}`,
        borderRadius: "50px",
      },

      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: _palette.secondary.light,
      },

      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: _palette.secondary.main,
        borderWidth: "2px",
      },

      "&.MuiFilledInput-root": {
        backgroundColor: _palette.primary.main,
        "&.MuiInputBase-colorPrimary": {
          color: _palette.creme.main,

          "& .MuiOutlinedInput-notchedOutline": {
            border: `1px solid ${_palette.primary.main}`,
          },

          "& .MuiSvgIcon-root": {
            color: _palette.creme.main,
          },
        },
      },
      "&.MuiOutlinedInput-root": {
        "&.MuiInputBase-colorPrimary": {
          color: _palette.primary.main,

          "& .MuiOutlinedInput-notchedOutline": {
            border: `1px solid ${_palette.primary.main}`,
          },

          "& .MuiSvgIcon-root": {
            color: _palette.primary.main,
          },
        },
      },

      "&.MuiInputBase-colorPrimary:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: _palette.primary.light,
      },

      "&.MuiInputBase-colorPrimary.Mui-focused .MuiOutlinedInput-notchedOutline":
        {
          borderColor: _palette.primary.main,
          borderWidth: "1px",
        },

      "&.Mui-error .MuiOutlinedInput-notchedOutline": {
        border: `1px solid ${_palette.error?.main}`,
      },

      "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
        borderColor: _palette.gray?.main,
      },
    },

    select: {
      padding: "16px 25px",
      display: "flex",
      alignItems: "center",
      fontSize: "16px",
      fontWeight: 500,
      lineHeight: "100%",
      boxSizing: "border-box",
    },
  },

  variants: [
    {
      props: { size: "small" as const },
      style: {
        "& .MuiSelect-select.MuiInputBase-input": {
          height: "auto",
          minHeight: "auto",
          padding: "12px 13px",
          fontSize: "12px",
          fontStyle: "normal",
          fontWeight: 500,
          lineHeight: "100%",
        },
      },
    },
  ],
});

export default MuiSelect;
export const MuiSelectInputLabel = ({
  _palette,
}: {
  _palette: Theme["palette"];
}) => ({
  styleOverrides: {
    root: {
      "& .MuiFormLabel-root": {
        fontSize: "20px",
        fontWeight: 500,

        // DEFAULT (secondary)
        color: _palette.secondary.main,

        "&.Mui-focused": {
          color: _palette.secondary.main,
        },

        // 🔥 PRIMARY
        "&.MuiFormLabel-colorPrimary": {
          color: _palette.primary.main,

          "&.Mui-focused": {
            color: _palette.primary.main,
          },
        },

        // 🔥 SECONDARY (explicitly add this)
        "&.MuiFormLabel-colorSecondary": {
          color: _palette.secondary.main,

          "&.Mui-focused": {
            color: _palette.secondary.main,
          },
        },

        "&.Mui-error": {
          color: _palette.error?.main,
        },

        "&.Mui-disabled": {
          color: _palette.gray?.main,
        },
      },
    },
  },
});
