import MuiButton from "./muiButton";
import MuiCard from "./muiCard";
import { MuiInput, MuiTextField } from "./muiInput";
import MuiInputLabel from "./MuiInputLabel";
import MuiTextArea from "./muiTextArea";
import MuiMenu, { MuiMenuItem } from "./muiMenu";
import MuiModal from "./muiModal";
import MuiSelect, { MuiSelectInputLabel } from "./muiSelect";
import MuiSwitch from "./muiSwitch";
import MuiTabs from "./muiTabs";
import MuiTab from "./muiTab";
import {
  MuiPickersDay,
  MuiPickersCalendarHeader,
  MuiDayCalendar,
  MuiPickersTextField,
  MuiPickersOutlinedInput,
  MuiPickersFilledInput,
} from "./muiDatePicker";
import {
  MuiTable,
  MuiTableHead,
  MuiTableBody,
  MuiTableRow,
  MuiTableCell,
} from "./muiTable";
import ActionCard from "./actionCard";
import type { Theme } from "@mui/material/styles";
const overrides = ({ _palette }: { _palette: Theme["palette"] }) => ({
  MuiButton: MuiButton(),
  MuiCard: MuiCard({ _palette }),
  ActionCard: ActionCard({ _palette }),
  MuiInput: MuiInput(),
  MuiTable: MuiTable({ _palette }),
  MuiTableHead: MuiTableHead({ _palette }),
  MuiTableBody: MuiTableBody({ _palette }),
  MuiTableRow: MuiTableRow(),
  MuiTableCell: MuiTableCell({ _palette }),
  MuiTextField: {
    styleOverrides: {
      ...MuiTextField({ _palette }).styleOverrides,
      root: {
        ...MuiTextField({ _palette }).styleOverrides?.root,
        ...MuiTextArea({ _palette }).styleOverrides?.root,
      },
    },
  },
  MuiInputLabel: MuiInputLabel({ _palette }),
  MuiMenu: MuiMenu({ _palette }),
  MuiMenuItem: MuiMenuItem({ _palette }),
  MuiModal: MuiModal({ _palette }),
  MuiSelect: MuiSelect({ _palette }),
  MuiSelectInputLabel: MuiSelectInputLabel({ _palette }),
  MuiSwitch: MuiSwitch({ _palette }),
  MuiTabs: MuiTabs({ _palette }),
  MuiTab: MuiTab({ _palette }),
  MuiPickersDay: MuiPickersDay({ _palette }),
  MuiPickersCalendarHeader: MuiPickersCalendarHeader({ _palette }),
  MuiDayCalendar: MuiDayCalendar({ _palette }),
  MuiPickersTextField: MuiPickersTextField({ _palette }),
  MuiPickersOutlinedInput: MuiPickersOutlinedInput({ _palette }),
  MuiPickersFilledInput: MuiPickersFilledInput({ _palette }),
});

export default overrides;
