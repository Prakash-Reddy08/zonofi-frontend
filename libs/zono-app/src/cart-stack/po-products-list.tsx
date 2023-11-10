import { POLines } from '@zonofi/seller-rtk-store';
import React from 'react';
import { titleTruncate, useGroupPoData } from '../helpers';
import { CfaDivisionListItem } from '../order-stack';
import { PoDetailsProductListItem } from './po-details-product-list-item';
import _ from 'lodash';
import { PoFileTemplateStatus } from '../types';

interface PoProductsListProps {
  data: POLines[];
  poFileId: string;
  freshDeskTicketId?: number;
  onDeletePress: (val: POLines[]) => void;
}

export const PoProductsList: React.FC<PoProductsListProps> = ({
  data,
  poFileId,
  freshDeskTicketId,
  onDeletePress,
}) => {
  const { polines } = useGroupPoData<POLines>(data);

  return polines.map((val, index) => {
    return (
      <CfaDivisionListItem
        key={index}
        activeOrder={true}
        splitId={val.splitBy}
        list={val.subRows}
        renderListItem={({ item }) => {
          const selectedOrder = {
            id: item?.productVariantId,
            orderLineId: item?.orderLineId,
            poFileLineId: item?.poFileLinesId,
            poFileId: poFileId || item?.poFileId,
            minOrderQty: item?.product?.MOQ,
            packSize: item?.product?.packSize,
            quantity:
              item?.status === PoFileTemplateStatus.ORDER_CREATED
                ? item?.quantity
                : 0,
            modeOfOrder: item?.modeOfOrder,
          };
          return (
            <PoDetailsProductListItem
              name={titleTruncate(
                item?.productVariant?.translations[0]?.name ?? '-',
                20
              )}
              code={item.productVariant?.sku}
              gstPercent={
                item.taxLines && !_.isEmpty(item.taxLines)
                  ? `${Number(item.taxLines[0]?.taxCategory.split('-')[1])}% `
                  : ''
              }
              gstPrice={Number(item.linePriceWithTax) - Number(item.linePrice)}
              orderedAmt={Number(item.proratedLinePriceWithTax)}
              pts={Number(item?.unitPrice)}
              tag={item?.divisionName}
              promotionId={item?.promotionId}
              promotionPrice={Number(item?.discountedLinePrice)}
              selectedOrder={selectedOrder}
              freshDeskTicketId={freshDeskTicketId}
              lineStatus={item?.status}
            />
          );
        }}
        showDelete={true}
        showStatus={false}
        name={val.name}
        skuCount={val.subRows.length}
        orderId={val.orderId}
        onDeletePress={() => onDeletePress(val.subRows)}
      />
    );
  });
};
