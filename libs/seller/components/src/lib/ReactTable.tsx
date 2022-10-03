import React, { useState } from 'react';
import { useTable } from 'react-table';
import { Table } from 'react-bootstrap';

const ReactTable = (props) => {
  const { columns, data, padding } = props;
  const [hoveredItemId, setHoveredItemId] = useState('');
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({
      columns,
      data,
    });

  // Render the UI for your table
  return (
    <Table
      className="flex-table"
      borderless
      {...getTableProps()}
      style={{
        backgroundColor: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
      }}
    >
      <thead
        style={{
          width: '98%',
          marginLeft: '1%',
          borderLeft: 0,
          borderRight: 0,
        }}
      >
        {headerGroups.map((headerGroup) => (
          <tr
            {...headerGroup.getHeaderGroupProps()}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              display: 'flex',
              height: '100%',
            }}
          >
            {headerGroup.headers.map((column) => (
              <th
                {...column.getHeaderProps()}
                style={{
                  borderBottom: 'none',
                  display: 'flex',
                  marginRight:
                    (column as any)?.alignment === 'flex-end' ? '3%' : 0,
                  justifyContent: (column as any)?.alignment ?? 'center',
                  flex: 1,
                  paddingTop: padding,
                  paddingBottom: padding,
                }}
              >
                {column.render('Header')}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <div
        style={{
          backgroundColor: '#292933',
          height: 2,
          width: '98%',
          marginLeft: '1%',
        }}
      />

      <tbody
        style={{
          overflowY: 'scroll',
          overflowX: 'hidden',
          display: 'block',
          justifyContent: 'center',
          alignItems: 'center',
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
                    ? '#1b1c24'
                    : evenRow
                    ? null
                    : 'rgb(33, 34, 43)',
                justifyContent: 'center',
                alignItems: 'center',
                width: '98%',
                display: 'flex',
                cursor: 'pointer',
                marginLeft: '1%',
                borderRadius: 6,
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
                      color: 'white',
                      marginRight:
                        (cell.column as any)?.alignment === 'flex-end'
                          ? '3%'
                          : 0,
                      justifyContent:
                        (cell.column as any)?.alignment ?? 'center',
                      paddingTop: padding,
                      paddingBottom: padding,
                      display: 'flex',
                      flex: 1,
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
