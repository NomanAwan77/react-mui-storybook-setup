import { alpha } from "@mui/material/styles";
declare module "@mui/material/styles" {
  interface Palette {
    creme: Palette["primary"];
    gray: Palette["primary"];
    nightBlue: Palette["primary"];
    black: Palette["primary"];
    white: Palette["primary"];
    lightGray: Palette["primary"];
  }

  interface PaletteOptions {
    creme?: PaletteOptions["primary"];
    gray?: PaletteOptions["primary"];
    nightBlue?: PaletteOptions["primary"];
  }
}
const primaryBase = "#2563eb";
const secondaryBase = "#111827";
const cremeBase = "#f8fafc";
const grayBase = "#e5e7eb";
const nightBlueBase = "#1f2937";
const whiteBase = "#ffffff";
const blackBase = "#111111";
const lightGrayBase = "#f3f4f6";
const palette = {
  primary: {
    main: primaryBase,
    light: alpha(primaryBase, 0.7),
    contrastText: cremeBase,
  },
  secondary: {
    main: secondaryBase,
    light: alpha(secondaryBase, 0.7),
    contrastText: cremeBase,
  },
  creme: {
    main: cremeBase,
    light: alpha(cremeBase, 0.7),
    contrastText: nightBlueBase,
  },
  gray: {
    main: grayBase,
    contrastText: nightBlueBase,
  },
  nightBlue: {
    main: nightBlueBase,
    light: alpha(nightBlueBase, 0.7),
    contrastText: cremeBase,
  },
  white: {
    main: whiteBase,
    contrastText: nightBlueBase,
  },
  black: {
    main: blackBase,
    light: alpha(blackBase, 0.75),
    dark: alpha(blackBase, 0.25),
  },
  lightGray: {
    main: lightGrayBase,
  },
};

export default palette;
