import type { Theme } from "@mui/material/styles";

const MuiTextArea = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      "&.MuiTextArea-root": {
        "& .MuiOutlinedInput-root": {
          borderRadius: "20px",
          border: `2px solid ${_palette?.secondary?.main}`,
          alignItems: "flex-start",
          "& .MuiOutlinedInput-notchedOutline": {
            borderRadius: "20px",
            border: "none",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
          "&.Mui-error": {
            borderColor: _palette?.error?.main,
          },
        },
        "& .MuiInputBase-input": {
          // padding: "16px 18px",
          color: _palette?.secondary?.main,
          "&::placeholder": {
            color: _palette?.secondary?.light,
            opacity: 1,
          },
        },
      },
    },
  },
});

export default MuiTextArea;
