import '@mui/material/ToggleButton';
import '@mui/material/Button';

declare module '@mui/material/ToggleButton' {
  interface ToggleButtonPropsVariantOverrides {
    pill: true;
    square: true;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    creme: true;
    gray: true;
    nightBlue: true;
  }
}

declare module '@mui/material/styles' {
  interface Components {
    ActionCard?: {
      styleOverrides?: {
        root?: Record<string, unknown>;
        iconWrapper?: Record<string, unknown>;
        label?: Record<string, unknown>;
      };
    };
  }
}
