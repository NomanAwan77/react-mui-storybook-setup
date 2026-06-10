import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider as StylesThemeProvider } from "@mui/styles";
import theme from "./theme/appTheme.ts";

createRoot(document.getElementById("root")!).render(
  <MuiThemeProvider theme={theme}>
    <StylesThemeProvider theme={theme}>
      <App />
    </StylesThemeProvider>
  </MuiThemeProvider>,
);
