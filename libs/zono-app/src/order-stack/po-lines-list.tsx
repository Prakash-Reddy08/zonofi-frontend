import { POLines } from '@zonofi/seller-rtk-store';
import React from 'react';
import { CfaDivisionListItem } from './cfa-division-list-item';
import { OrderedProductsListItem } from './ordered-products-list-item';
import _ from 'lodash';
import { useGroupPoData } from '../helpers';
import { OrderVariants } from '../types';
import { ZONOAPPROUTES } from '../constants';

interface PoLinesListProps {
  data: POLines[];
  importSource: string;
}

export const PoLinesList: React.FC<PoLinesListProps> = ({
  data,
  importSource,
}) => {
  const navigateToProductDetails = (id: number) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const { polines } = useGroupPoData<POLines>(data, importSource);

  return polines.map((val) => {
    return (
      <CfaDivisionListItem
        activeOrder={false}
        splitId={val.splitBy}
        list={val.subRows}
        renderListItem={({ item }) => (
          <OrderedProductsListItem
            navigateToProduct={() =>
              item?.productVariant?.id &&
              navigateToProductDetails(item?.productVariant?.id)
            }
            code={item.productVariant?.sku}
            gstPercent={
              item.taxLines && !_.isEmpty(item.taxLines)
                ? Number(item.taxLines[0]?.taxCategory.split('-')[1])
                : 0
            }
            variant={OrderVariants.PO}
            gstPrice={Number(item.linePriceWithTax) - Number(item.linePrice)}
            orderedAmt={Number(item.proratedLinePriceWithTax)}
            invoicedAmt={Number(item?.invoiceLineSummary?.totalAmount)}
            name={item?.productVariant?.translations[0]?.name || '-'}
            pts={Number(item.unitPrice)}
            qty={item.quantity}
            tag={item.divisionName}
            promotionId={item.promotionIds}
            promotionPrice={Number(item.discountedLinePrice)}
            invoicedItems={item?.invoiceLineSummary?.totalQty}
            orderNumber={item?.refOrderNumberL}
            coNumber={item?.erpOrderNumber}
            orderSavings={
              Number(item?.linePrice) - Number(item?.discountedLinePrice)
            }
            linePrice={item?.linePrice}
            lineTax={item?.lineTax}
            discountedLinePrice={item?.discountedLinePrice}
          />
        )}
        name={val.name}
        skuCount={val.subRows.length}
        status={val.status}
      />
    );
  });
};
