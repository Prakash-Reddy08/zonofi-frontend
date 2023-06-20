import React, { useContext } from 'react';
import { Table } from 'react-bootstrap';
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { ThemeContext } from '../contexts/ThemeContext';

export const AllInclusiveTable = (props: any) => {
  const { columns, data } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        overflow: 'auto',
      }}
    >
      <Table
        className="generic-table"
        style={{ borderSpacing: 0, width: '100%' }}
      >
        <thead
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 99,
            backgroundColor: theme.dropDown.background,
          }}
        >
          {tableInstance.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  style={{
                    textAlign: 'left',
                    paddingLeft: 12,
                    borderTop: `2px solid ${theme.table.highlight}`,
                    borderBottom: `2px solid ${theme.table.highlight}`,
                    minWidth: 100,
                  }}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {tableInstance.getRowModel().rows.map((row, index) => {
            const evenRow = index % 2 === 0;
            return (
              <tr
                key={row.id}
                style={{
                  backgroundColor: evenRow
                    ? 'transparent'
                    : theme.table.secondRow,
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    style={{
                      textAlign: 'left',
                      paddingLeft: 12,
                    }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default AllInclusiveTable;
