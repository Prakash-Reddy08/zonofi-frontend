import './products-table.scss';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import React, { useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';
import { SHARED_SVGS } from '@zonofi/shared';

export const ProductsTable: React.FC<{
  columns: ColumnDef<ProductVariants, any>[];
  data: any[];
  onClickParentSKU?: (productId: number) => void;
}> = ({ columns, data, onClickParentSKU }) => {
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
          const onlyOneVariant = row?.length === 2;
          return (
            <>
              <tbody className="products-table-container">
                {row.map((subRow, subRowIndex) => {
                  if (subRow.original.type === 'parent') {
                    return (
                      <tr
                        id={subRow.id}
                        className={
                          onlyOneVariant
                            ? 'products-table-container-hide-parent'
                            : ''
                        }
                        onClick={() =>
                          onClickParentSKU &&
                          onClickParentSKU(subRow?.original?.productId)
                        }
                      >
                        <td
                          colSpan={columns.length}
                          className="seller-font-size-small primary-font-semibold"
                        >
                          <div className="products-table-parent">
                            <span>
                              {subRow?.original?.parentSku
                                ? `SKU: ${subRow?.original?.parentSku}`
                                : ''}
                            </span>
                            <span> - </span>
                            <div className="products-table-link">
                              <span>Preview </span>
                              <img src={SHARED_SVGS.ExternalLinkBlueIcon} />
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  }
                  return (
                    <tr
                      key={subRow.id}
                      className={
                        onlyOneVariant
                          ? 'products-table-container-only-variant-row'
                          : ''
                      }
                    >
                      {subRow.getVisibleCells().map((cell: any) => (
                        <td
                          key={cell.id}
                          className={
                            onlyOneVariant
                              ? 'products-table-container-only-variant'
                              : ''
                          }
                        >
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
      </table>
    </div>
  );
};
