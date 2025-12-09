import { getFormattedAmount } from '@zonofi/common';
import { ICellRendererParams } from 'ag-grid-community';
import { isUndefined } from 'lodash';
import React from 'react';

export const PriceRenderer: React.FC<
  ICellRendererParams<any> & { context: any }
> = (props) => {
  const { data: row } = props;
  if (isUndefined(row?.price) && isUndefined(row?.discountedPrice)) {
    return '';
  }
  if (isUndefined(row?.productVariantId)) {
    return '-';
  }
  if (!isUndefined(row?.discountedPrice) && row?.price !== row?.discountedPrice)
    return (
      <>
        <span
          style={{
            textDecoration: 'line-through',
            marginRight: '5px',
          }}
        >
          {getFormattedAmount(row?.price)}
        </span>
        {getFormattedAmount(row?.discountedPrice)}
      </>
    );
  return getFormattedAmount(row?.price);
};
