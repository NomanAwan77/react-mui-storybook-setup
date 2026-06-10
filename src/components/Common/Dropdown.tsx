import { useState } from "react";
import { Menu, MenuItem } from "@mui/material";
import type { MenuProps } from "@mui/material/Menu";

export type DropdownItem = {
  label: string;
  onClick: () => void;
  variant?: "default" | "primary";
};

export type DropdownProps = {
  trigger: React.ReactNode;
  items?: DropdownItem[];
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  anchorOrigin?: MenuProps["anchorOrigin"];
  transformOrigin?: MenuProps["transformOrigin"];
  MenuProps?: Partial<MenuProps>;
};

export default function Dropdown({
  trigger,
  items,
  children,
  open: controlledOpen,
  onOpenChange,
  anchorOrigin = { vertical: "bottom", horizontal: "right" },
  transformOrigin = { vertical: "top", horizontal: "right" },
  MenuProps: menuProps = {},
}: DropdownProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
    if (!isControlled) setInternalOpen(true);
    onOpenChange?.(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    if (!isControlled) setInternalOpen(false);
    onOpenChange?.(false);
  };

  const content = items?.length
    ? items.map((item, index) => (
        <MenuItem
          key={index}
          onClick={() => {
            item.onClick();
            handleClose();
          }}
          className={
            item.variant === "primary" ? "dropdown-item-primary" : undefined
          }
        >
          {item.label}
        </MenuItem>
      ))
    : children;

  return (
    <>
      <span
        onClick={handleOpen}
        style={{ cursor: "pointer", display: "inline-flex" }}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {trigger}
      </span>
      <Menu
        open={open}
        onClose={handleClose}
        anchorEl={anchorEl}
        anchorOrigin={anchorOrigin}
        transformOrigin={transformOrigin}
        disableScrollLock
        {...menuProps}
        sx={{ ...menuProps.sx, "& .MuiPaper-root": { mt: 1.5, minWidth: 330 } }}
      >
        {content}
      </Menu>
    </>
  );
}
