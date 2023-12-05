import { POLines } from '@zonofi/seller-rtk-store';
import React from 'react';
import { CfaDivisionListItem } from './cfa-division-list-item';
import { OrderedProductsListItem } from './ordered-products-list-item';
import _ from 'lodash';
import { titleTruncate, useGroupPoData } from '../helpers';

interface PoLinesListProps {
  data: POLines[];
  importSource: string;
}

export const PoLinesList: React.FC<PoLinesListProps> = ({
  data,
  importSource,
}) => {
  const { polines } = useGroupPoData<POLines>(data, importSource);
  return polines.map((val) => {
    return (
      <CfaDivisionListItem
        activeOrder={false}
        splitId={val.splitBy}
        list={val.subRows}
        renderListItem={({ item }) => (
          <OrderedProductsListItem
            code={item.productVariant?.sku}
            gstPercent={
              item.taxLines && !_.isEmpty(item.taxLines)
                ? Number(item.taxLines[0]?.taxCategory.split('-')[1])
                : 0
            }
            gstPrice={Number(item.linePriceWithTax) - Number(item.linePrice)}
            orderedAmt={Number(item.proratedLinePriceWithTax)}
            invoicedAmt={Number(item?.invoiceLineSummary?.totalAmount)}
            name={titleTruncate(
              item?.productVariant?.translations[0]?.name ?? '-',
              20
            )}
            pts={Number(item.unitPrice)}
            qty={item.quantity}
            tag={item.divisionName}
            promotionId={item.promotionIds}
            promotionPrice={Number(item.discountedLinePrice)}
            invoicedItems={item?.invoiceLineSummary?.totalQty}
            orderNumber={item?.refOrderNumberL}
          />
        )}
        name={val.name}
        skuCount={val.subRows.length}
        status={val.status}
      />
    );
  });
};
