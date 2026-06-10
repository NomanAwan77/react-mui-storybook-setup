import type { Theme } from "@mui/material/styles";

const MuiTable = ({ _palette }: { _palette: Theme["palette"] }) => {
  void _palette;

  return {
    styleOverrides: {
      root: {
        width: "100%",
      },
    },
  };
};

const MuiTableHead = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      backgroundColor: _palette?.white?.main,
      "& .MuiTableCell-root": {
        "&.primaryHeader": {
          color: _palette?.creme?.main,
          backgroundColor: _palette?.primary?.main,
        },
        "&.secondaryHeader": {
          color: _palette?.creme?.main,
          backgroundColor: _palette?.secondary?.main,
        },
        fontSize: 14,
        fontWeight: 700,
        lineHeight: 1.255,
        border: "none",
        padding: "16px 20px",
      },
    },
  },
});

const MuiTableBody = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      "& .MuiTableCell-root": {
        fontSize: 14,
        color: _palette?.secondary?.main,
        fontWeight: 500,
        borderBottom: "2px dashed",
        borderBottomColor: _palette?.secondary?.main,
        padding: "25px 20px",
      },
      "& .MuiTableRow-root:last-child .MuiTableCell-root": {
        borderBottom: "none",
      },
    },
  },
});

const MuiTableRow = () => ({
  styleOverrides: {
    root: {},
  },
});

const MuiTableCell = ({ _palette }: { _palette: Theme["palette"] }) => ({
  styleOverrides: {
    root: {
      fontFamily: "inherit",
    },
    head: {
      backgroundColor: _palette?.nightBlue?.main,
      color: _palette?.creme?.main,
      fontSize: 14,
      fontWeight: 700,
      border: "none",
    },
    body: {
      fontSize: 14,
      color: _palette?.secondary?.main,
      fontWeight: 500,
    },
  },
});

export { MuiTable, MuiTableHead, MuiTableBody, MuiTableRow, MuiTableCell };
