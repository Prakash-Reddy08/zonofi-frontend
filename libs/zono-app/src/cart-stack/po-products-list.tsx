import { POLineData, POLines } from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import { titleTruncate, useGroupPoData } from '../helpers';
import { View } from 'react-native';
import { CfaDivisionListItem } from '../order-stack';
import { PoDetailsProductListItem } from './po-details-product-list-item';

interface PoProductsListProps {
  data: POLineData[];
}

export const PoProductsList: React.FC<PoProductsListProps> = ({ data }) => {
  const { polines } = useGroupPoData<POLineData>(data);

  return polines.map((val) => {
    return (
      <CfaDivisionListItem
        splitId={val.splitBy}
        list={val.subRows.map((item) => (
          <PoDetailsProductListItem
            name={item.product.name}
            code={item.product.sku}
            gstPercent={
              item?.taxCategory?.includes('-')
                ? `(${item.taxCategory.split('-')[1]}%)`
                : ''
            }
            gstPrice={Number(item.linePriceWithTax) - Number(item.linePrice)}
            orderedAmt={Number(item.proratedLinePriceWithTax)}
            pts={Number(item.unitPrice)}
            tag={item.divisionName}
            promotionId={item.promotionId}
            promotionPrice={Number(item.discountedLinePrice)}
          />
        ))}
        showDelete={true}
        showStatus={false}
        name={val.name}
        orderId={''}
        skuCount={val.subRows.length}
        status={val.status}
      />
    );
  });
};
