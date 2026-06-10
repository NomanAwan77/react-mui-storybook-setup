import {
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  type SxProps,
  type Theme,
} from "@mui/material";

export type TableColumn<T = Record<string, unknown>> = {
  name: string;
  id?: string;
  selector?: (row: T) => unknown;
  cell?: (row: T) => React.ReactNode;
  align?: "left" | "center" | "right";
  width?: number | string;
  minWidth?: number | string;
  sortable?: boolean;
};

export type TableProps<T = Record<string, unknown>> = {
  columns: TableColumn<T>[];
  rows: T[];
  containerSx?: SxProps<Theme>;
  tableSx?: SxProps<Theme>;
  rowHeader?: string;
  onRowClick?: (row: T) => void;
};

function resolveCellValue<T>(row: T, column: TableColumn<T>): React.ReactNode {
  if (column.cell) {
    return column.cell(row);
  }
  if (column.selector) {
    return column.selector(row) as React.ReactNode;
  }
  const key = (column.id ?? column.name) as string;
  const value = (row as Record<string, unknown>)[key];
  return value as React.ReactNode;
}

export default function Table<T = Record<string, unknown>>({
  columns,
  rows,
  containerSx,
  tableSx,
  rowHeader,
  onRowClick,
}: TableProps<T>) {
  return (
    <TableContainer sx={containerSx}>
      <MuiTable sx={tableSx} size="small" stickyHeader={false}>
        <TableHead>
          <TableRow>
            {columns.map((col, index) => (
              <TableCell
                key={col.id ?? col.name ?? index}
                align={col.align ?? "left"}
                className={rowHeader}
                sx={{
                  ...(col.width != null ? { width: col.width } : {}),
                  ...(col.minWidth != null ? { minWidth: col.minWidth } : {}),
                }}
              >
                {col.name}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow
              key={(row as any).id ?? rowIndex}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              sx={onRowClick ? { cursor: "pointer" } : undefined}
            >
              {columns.map((col, colIndex) => {
                const value = resolveCellValue(row, col);
                return (
                  <TableCell
                    key={col.id ?? col.name ?? colIndex}
                    align={col.align ?? "left"}
                    sx={[
                      ...(col.width != null || col.minWidth != null
                        ? [
                            {
                              ...(col.width != null
                                ? { width: col.width }
                                : {}),
                              ...(col.minWidth != null
                                ? { minWidth: col.minWidth }
                                : {}),
                            },
                          ]
                        : []),
                    ]}
                  >
                    {value}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
}
