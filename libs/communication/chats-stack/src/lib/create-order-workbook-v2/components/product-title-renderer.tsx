import { ICellRendererParams } from 'ag-grid-community';
import React from 'react';
import { RowItem } from '../model';
import { Product } from '@zonofi/seller-rtk-store';

export const ProductTitleRenderer: React.FC<
  ICellRendererParams<any> & { context: any }
> = (props) => {
  const { context, eGridCell } = props;
  const data = props.data as RowItem;
  return (
    <div className="create-order-workbook-product-title-renderer">
      <div className="create-order-workbook-product-title-renderer-title">
        {data.productTitle}
      </div>
      <div className="create-order-workbook-product-title-renderer-facets">
        {(data?.facets || [])?.map((item, i, arr) => {
          return `${item?.facetName}: ${
            item?.facetValue
          }${i < arr.length - 1 ? ' • ' : ''}`;
        })}
      </div>
    </div>
  );
};
