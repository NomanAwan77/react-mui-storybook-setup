import { createTheme } from "@mui/material/styles";
import overrides from "./overrides";
import palette from "./palette";
import typography from "./typography";
import breakpoints from "./breakpoints";
const color = createTheme({ palette, breakpoints });
const baseTheme = {
  typography: typography(color.palette),
  overrides: overrides({ _palette: color.palette }),
};

const appTheme = createTheme(color, breakpoints, {
  ...baseTheme,
  components: {
    MuiButton: baseTheme.overrides.MuiButton,
    MuiCard: baseTheme.overrides.MuiCard,
    ActionCard: baseTheme.overrides.ActionCard,
    MuiInput: baseTheme.overrides.MuiInput,
    MuiTextField: baseTheme.overrides.MuiTextField,
    MuiInputLabel: baseTheme.overrides.MuiInputLabel,
    MuiMenu: baseTheme.overrides.MuiMenu,
    MuiMenuItem: baseTheme.overrides.MuiMenuItem,
    MuiModal: baseTheme.overrides.MuiModal,
    MuiSelect: baseTheme.overrides.MuiSelect,
    MuiSelectInputLabel: baseTheme.overrides.MuiSelectInputLabel,
    MuiSwitch: baseTheme.overrides.MuiSwitch,
    MuiTable: baseTheme.overrides.MuiTable,
    MuiTableHead: baseTheme.overrides.MuiTableHead,
    MuiTableBody: baseTheme.overrides.MuiTableBody,
    MuiTableRow: baseTheme.overrides.MuiTableRow,
    MuiTableCell: baseTheme.overrides.MuiTableCell,
    MuiTabs: baseTheme.overrides.MuiTabs,
    MuiTab: baseTheme.overrides.MuiTab,
    MuiPickersDay: baseTheme.overrides.MuiPickersDay,
    MuiPickersCalendarHeader: baseTheme.overrides.MuiPickersCalendarHeader,
    MuiDayCalendar: baseTheme.overrides.MuiDayCalendar,
    MuiPickersTextField: baseTheme.overrides.MuiPickersTextField,
    MuiPickersOutlinedInput: baseTheme.overrides.MuiPickersOutlinedInput,
    MuiPickersFilledInput: baseTheme.overrides.MuiPickersFilledInput,
  },
});

export default appTheme;
