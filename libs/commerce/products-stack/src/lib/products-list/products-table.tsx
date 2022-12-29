import React, { useState } from 'react';
import { useTable } from 'react-table';
import { Table } from 'react-bootstrap';

const ProductsTable = (props: any) => {
  const { columns, data, padding } = props;
  const [hoveredItemId, setHoveredItemId] = useState('');
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({
      columns,
      data,
    });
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
                backgroundColor: 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                borderRadius: '6px',
              }}
              {...row.getRowProps()}
              onClick={() => {}}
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

export default ProductsTable;
