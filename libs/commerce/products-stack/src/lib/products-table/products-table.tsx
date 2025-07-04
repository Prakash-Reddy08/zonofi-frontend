import './products-table.scss';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import React, { useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';

export const ProductsTable: React.FC<{
  columns: ColumnDef<ProductVariants, any>[];
  data: any[];
}> = ({ columns, data }) => {
  const table = useReactTable({
    data: data,
    columns: columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const rows = useMemo(() => {
    const temp: any[][] = [];
    let subRow: any[] = [];

    table.getRowModel().rows.forEach((row) => {
      if (row.original.type === 'parent') {
        if (subRow.length) temp.push(subRow);
        subRow = [];
        subRow.push(row);
      } else {
        subRow.push(row);
      }
    });
    if (subRow.length) {
      temp.push(subRow);
    }
    return temp;
  }, [table, data]);

  console.log('rows: ', rows);

  return (
    <div className="products-table">
      <table>
        <thead className="seller-font-size-regular primary-font-semibold">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tr>
          <td colSpan={columns.length}></td>
        </tr>

        {rows.map((row) => {
          return (
            <>
              <tbody className="products-table-container">
                {row.map((subRow) => {
                  if (subRow.original.type === 'parent') {
                    return (
                      <tr id={subRow.id}>
                        <td
                          colSpan={columns.length}
                          className="seller-font-size-small primary-font-semibold"
                        >
                          {subRow?.original?.parentSku
                            ? `SKU: ${subRow?.original?.parentSku}`
                            : 'Parent SKU'}
                        </td>
                      </tr>
                    );
                  }
                  return (
                    <tr key={subRow.id}>
                      {subRow.getVisibleCells().map((cell: any) => (
                        <td key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>

              <tr>
                <td colSpan={columns.length}></td>
              </tr>
            </>
          );
        })}

        {/* <tbody className="products-table-container">
          <tr>
            <td
              colSpan={columns.length}
              className="seller-font-size-small primary-font-semibold"
            >
              SKU: US0000
            </td>
          </tr>
          {Array.from({ length: 3 })?.map(() => {
            return (
              <tr>
                <td>Image</td>
                <td>Title + SKU + Tags</td>
                <td>Tax</td>
                <td>Price</td>
                <td>Margin</td>
                <td>Count</td>
                <td>Status</td>
              </tr>
            );
          })}
        </tbody>
        <tr>
          <td colSpan={columns.length}></td>
        </tr>
        <tbody className="products-table-container">
          <tr>
            <td
              colSpan={columns.length}
              className="seller-font-size-small primary-font-semibold"
            >
              SKU: BH0000
            </td>
          </tr>
          {Array.from({ length: 4 })?.map(() => {
            return (
              <tr>
                <td>Image</td>
                <td>Title + SKU + Tags</td>
                <td>Tax</td>
                <td>Price</td>
                <td>Margin</td>
                <td>Count</td>
                <td>Status</td>
              </tr>
            );
          })}
        </tbody> */}
      </table>
    </div>
  );
};
