import './products-table.scss';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import React from 'react';

export const ProductsTable: React.FC<{ data1: ProductVariants[] }> = ({
  data1,
}) => {
  const numberOfColumns = 7;

  return (
    <div className="products-table">
      <table>
        <thead className="seller-font-size-regular primary-font-semibold">
          <tr>
            <th>Image</th>
            <th>Title + SKU + Tags</th>
            <th>Tax</th>
            <th>Price</th>
            <th>Margin</th>
            <th>Count</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody className="products-table-container">
          <tr>
            <td
              colSpan={numberOfColumns}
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
                <td>
                  MarginMarginMarginMarginMarginMarginMarginMarginMarginMarginMargin
                </td>
                <td>Count</td>
                <td>Status</td>
              </tr>
            );
          })}
        </tbody>
        <tr>
          <td colSpan={numberOfColumns}></td>
        </tr>
        <tbody className="products-table-container">
          <tr>
            <td
              colSpan={numberOfColumns}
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
                <td>
                  TaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTaxTax
                </td>
                <td>Price</td>
                <td>Margin</td>
                <td>Count</td>
                <td>Status</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
