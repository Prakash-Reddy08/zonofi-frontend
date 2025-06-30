import './products-table.scss';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import React from 'react';

export const ProductsTable: React.FC<{ data1: ProductVariants[] }> = ({
  data1,
}) => {
  return (
    <table className="product-table">
      <tr>
        <th>Image</th>
        <th>Title + SKU + Tags</th>
        <th>Tax</th>
        <th>Price</th>
        <th>Margin</th>
        <th>Count</th>
        <th>Status</th>
      </tr>

      <tr className="sku-header-row">
        <td
          style={{
            background: '#848484',
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
          }}
          colSpan={7}
        >
          SKU: US0000
        </td>
      </tr>

      {Array.from({ length: 3 })?.map((e, i) => {
        return (
          <tr
            style={{
              background: '#ffb3b3',
            }}
          >
            <td
              style={{
                ...(i === 2 ? { borderBottomLeftRadius: 8 } : {}),
              }}
            >
              Image
            </td>
            <td>Title + SKU + Tags</td>
            <td>Tax</td>
            <td>Price</td>
            <td>Margin</td>
            <td>Count</td>
            <td
              style={{
                ...(i === 2 ? { borderBottomRightRadius: 8 } : {}),
              }}
            >
              Status
            </td>
          </tr>
        );
      })}

      <tr className="sku-header-row">
        <td colSpan={7}></td>
      </tr>

      <tr className="sku-header-row">
        <td
          style={{
            background: '#848484',
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
          }}
          colSpan={7}
        >
          SKU: BH0000
        </td>
      </tr>

      {Array.from({ length: 4 })?.map((e, i) => {
        return (
          <tr
            style={{
              background: '#ffb3b3',
            }}
          >
            <td
              style={{
                ...(i === 3 ? { borderBottomLeftRadius: 8 } : {}),
              }}
            >
              Image
            </td>
            <td>Title + SKU + Tags</td>
            <td>Tax</td>
            <td>Price</td>
            <td>
              MarginMarginMarginMarginMarginMarginMarginMarginMarginMarginMarginMarginMarginMarginMargin
            </td>
            <td>Count</td>
            <td
              style={{
                ...(i === 3 ? { borderBottomRightRadius: 8 } : {}),
              }}
            >
              Status
            </td>
          </tr>
        );
      })}
    </table>
  );
};
