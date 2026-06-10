import type { Theme } from "@mui/material/styles";

const MuiSwitch = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      width: 46,
      height: 27,
      padding: 0,

      "&.MuiSwitch-sizeSmall": {
        width: 34,
        height: 20,
        "& .MuiSwitch-switchBase": {
          padding: 0,
        },
        "& .MuiSwitch-thumb": {
          width: 16,
          height: 16,
        },
        "& .MuiSwitch-switchBase.Mui-checked": {
          transform: "translateX(14px)",
        },
      },
    },

    switchBase: {
      padding: 0,
      margin: 2,
      transitionDuration: "300ms",

      "&.Mui-checked": {
        transform: "translateX(19px)",
        "& + .MuiSwitch-track": {
          opacity: 1,
        },
      },

      "&.MuiSwitch-colorPrimary.Mui-checked + .MuiSwitch-track": {
        backgroundColor: _palette.primary.main,
      },

      "&.MuiSwitch-colorSecondary.Mui-checked + .MuiSwitch-track": {
        backgroundColor: _palette.secondary.main,
      },
    },

    thumb: {
      width: 23,
      height: 23,
      borderRadius: "50%",
      backgroundColor: _palette?.white?.main,
      boxShadow: "none",
    },

    track: {
      borderRadius: 100,
      backgroundColor: "#D4D4D4",
      opacity: 1,
    },
  },

  variants: [
    {
      props: { size: "large" as const },
      style: {
        width: 58,
        height: 34,
        "& .MuiSwitch-thumb": {
          width: 29,
          height: 29,
        },
        "& .MuiSwitch-switchBase.Mui-checked": {
          transform: "translateX(25px)",
        },
      },
    },
  ],
});

export default MuiSwitch;
