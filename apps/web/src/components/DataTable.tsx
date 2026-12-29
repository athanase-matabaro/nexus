import type { ReactNode } from 'react';

export interface Column<T> {
  key: string;
  header: string;
  /** First column of a row: rendered as a row header. */
  rowHeader?: boolean;
  render: (row: T) => ReactNode;
}

/**
 * Responsive table. From the tablet breakpoint it is a normal table; on phones each row
 * becomes a stacked card with the column name before each value (CSS reads `data-label`).
 * Explicit ARIA roles keep the table semantics when CSS changes `display` on phones.
 */
export function DataTable<T>({
  caption,
  columns,
  rows,
  getRowKey,
}: {
  caption: string;
  columns: Array<Column<T>>;
  rows: T[];
  getRowKey: (row: T) => string;
}) {
  return (
    <table className="data-table" role="table">
      <caption className="data-table__caption">{caption}</caption>
      <thead>
        <tr role="row">
          {columns.map((column) => (
            <th key={column.key} scope="col" role="columnheader">
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={getRowKey(row)} role="row">
            {columns.map((column) =>
              column.rowHeader ? (
                <th key={column.key} scope="row" role="rowheader" data-label={column.header}>
                  {column.render(row)}
                </th>
              ) : (
                <td key={column.key} role="cell" data-label={column.header}>
                  {column.render(row)}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
