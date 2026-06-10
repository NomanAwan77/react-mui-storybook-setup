import type { Theme } from "@mui/material/styles";

const typography = (_palette: Theme["palette"]) => ({
  h1: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontWeight: 700,
    fontSize: "24px",
    letterSpacing: "normal",
    lineHeight: "32px",
  },
  h2: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontWeight: 700,
    fontSize: "36px",
    letterSpacing: "normal",
    lineHeight: "115%",
  },
  h3: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontWeight: 700,
    fontSize: "20px",
    letterSpacing: "normal",
    lineHeight: "28px",
  },
  h4: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontWeight: 700,
    fontSize: "16px",
    letterSpacing: "normal",
    lineHeight: "24px",
  },
  h5: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: _palette.secondary.main,
    fontWeight: 700,
    fontSize: "24px",
    letterSpacing: "normal",
    lineHeight: "100%",
  },
  h6: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: _palette.secondary.main,
    fontWeight: 700,
    fontSize: "18px",
    lineHeight: "100%",
  },
  // Subtitle Large
  subtitle1: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontWeight: 500,
    fontSize: "16px",
    letterSpacing: "normal",
    lineHeight: "24px",
  },
  // Subtitle Small
  subtitle2: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: _palette.secondary.main,
    fontWeight: 500,
    fontSize: "12px",
    lineHeight: "100%",
    letterSpacing: "1.2px",
  },
  // Subtitle Very Small
  subtitle4: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontWeight: 500,
    fontSize: "10px",
    letterSpacing: "normal",
    lineHeight: "12px",
  },
  // Body/Large
  body1: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: _palette.secondary.main,
    fontWeight: 400,
    fontSize: "16px",
    letterSpacing: "normal",
    lineHeight: "24px",
  },
  // Body/Medium
  body2: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: _palette.secondary.main,
    fontWeight: 500,
    fontSize: "14px",
    letterSpacing: "normal",
    lineHeight: "100%",
  },
  body2Bold: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: _palette.secondary.main,
    fontWeight: 700,
    fontSize: "14px",
    lineHeight: "100%",
    textTransform: "uppercase",
    letterSpacing: 1.4,
  },
  // Body/Small
  body3: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: _palette.secondary.light,
    fontWeight: 500,
    fontSize: "12px",
    letterSpacing: "normal",
    lineHeight: "100%",
  },
  body4: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: _palette.secondary.main,
    fontWeight: 500,
    fontSize: "13px",
    letterSpacing: "normal",
    lineHeight: "120%",
  },
  button: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontSize: "14px",
    fontWeight: 500,
    letterSpacing: "normal",
    lineHeight: "20px",

    // TODO: use this to remove upper case from buttons
    textTransform: "none",
  },
  caption: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    fontSize: "12px",
    fontWeight: 700,
    lineHeight: "100%",
    letterSpacing: "1.8px",
  },
  info: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontSize: "14px",
    fontWeight: 400,
    letterSpacing: "normal",
    lineHeight: "20px",
  },
  overline: {
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
    color: "#000",
    fontSize: "10px",
    fontWeight: 400,
    letterSpacing: "normal",
    lineHeight: "14px",
    textTransform: "normal",
  },
});

export default typography;
