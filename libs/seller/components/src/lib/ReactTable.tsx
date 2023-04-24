import React, { useContext, useState } from 'react';
import { useTable } from 'react-table';
import { Table } from 'react-bootstrap';
import { ThemeContext } from '@zonofi/shared';

const ReactTable = (props) => {
  const { columns, data, padding } = props;
  const [hoveredItemId, setHoveredItemId] = useState('');

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({
      columns,
      data,
    });

  // Render the UI for your table
  return (
    <Table
      className="flex-table"
      style={{ marginTop: 20 }}
      borderless
      {...getTableProps()}
    >
      <thead>
        {headerGroups.map((headerGroup) => (
          <tr {...headerGroup.getHeaderGroupProps()}>
            {headerGroup.headers.map((column) => (
              <th {...column.getHeaderProps()}>{column.render('Header')}</th>
            ))}
          </tr>
        ))}
        <div
          style={{
            borderWidth: 0.2,
            borderStyle: 'solid',
            backgroundColor: theme.table.highlight,
            borderColor: theme.table.highlight,
            marginTop: 10,
          }}
        />
      </thead>

      <tbody
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          overflowY: 'scroll',
          overflowX: 'hidden',
        }}
        {...getTableBodyProps()}
      >
        {rows.map((row, i) => {
          let evenRow = i % 2 === 0;
          //@ts-ignore
          let rowId = row.original.id;
          prepareRow(row);
          return (
            <tr
              style={{
                backgroundColor:
                  hoveredItemId === rowId
                    ? theme.table.firstRow
                    : evenRow
                    ? null
                    : theme.table.secondRow,
                // : '#21222B',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                width: '98%',
                borderRadius: '6px',
              }}
              {...row.getRowProps()}
              onClick={() =>
                props.isSummary
                  ? //@ts-ignore
                    props.navigation(row.original.id, row.original.inviteId)
                  : //@ts-ignore
                    props.navigation(row.original.id)
              }
              onMouseEnter={() => {
                //@ts-ignore
                setHoveredItemId(row.original.id);
              }}
              onMouseLeave={() => {
                //@ts-ignore
                if (hoveredItemId === row.original.id) {
                  setHoveredItemId('');
                }
              }}
            >
              {row.cells.map((cell) => {
                return (
                  <td
                    style={{
                      color: theme.text.primary,
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingTop: padding,
                      paddingBottom: padding,
                    }}
                    {...cell.getCellProps()}
                  >
                    {cell.render('Cell')}
                  </td>
                );
              })}
            </tr>
          );
        })}
        {props.isCustomer && (
          <div
            style={{
              height: '16%',
            }}
          />
        )}
      </tbody>
    </Table>
  );
};

export default ReactTable;
