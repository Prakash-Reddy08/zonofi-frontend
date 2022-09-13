import React, { useState } from 'react';
import { useTable } from 'react-table';
import { Table, Container, Row, Col } from 'react-bootstrap';

const ReactTable = (props) => {
  const { columns, data } = props;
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
        <div style={{ border: '0.2px solid #292933', marginTop: 10 }} />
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
                    ? '#2E2E34'
                    : evenRow
                    ? null
                    : '#15161B',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                width: '100%',
                borderRadius: '6px',
              }}
              {...row.getRowProps()}
              //@ts-ignore

              onClick={() => props.navigation(row.original.id)}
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
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingTop: 15,
                      paddingBottom: 15,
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
          ></div>
        )}
      </tbody>
    </Table>
  );
};

export default ReactTable;
