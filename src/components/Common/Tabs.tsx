import {
  Tabs as MuiTabs,
  Tab,
  type TabsProps as MuiTabsProps,
  type SxProps,
  type Theme,
} from "@mui/material";

export type CommonTabItem = {
  label: string;
  value: string | number;
  disabled?: boolean;
};

export type TabsProps = Omit<MuiTabsProps, "value" | "onChange" | "children"> & {
  tabs: CommonTabItem[];
  value: string | number;
  onChange: (value: string | number) => void;
  tabSx?: SxProps<Theme>;
  tabClassName?: string;
};

export default function Tabs({
  tabs,
  value,
  onChange,
  tabSx,
  tabClassName,
  ...rest
}: TabsProps) {
  return (
    <MuiTabs
      value={value}
      onChange={(_, selectedValue) => onChange(selectedValue)}
      {...rest}
    >
      {tabs.map((tab) => (
        <Tab
          key={String(tab.value)}
          label={tab.label}
          value={tab.value}
          disabled={tab.disabled}
          className={tabClassName}
          sx={tabSx}
        />
      ))}
    </MuiTabs>
  );
}
