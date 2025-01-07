import { ComOrderData, POLines } from '@zonofi/seller-rtk-store';
import React from 'react';
import { useGroupPoData } from '../helpers';
import { CfaDivisionListItem } from '../order-stack';
import { PoDetailsProductListItem } from './po-details-product-list-item';
import _ from 'lodash';
import { PoFileTemplateStatus } from '../types';

interface PoProductsListProps {
  data: POLines[];
  poFileId: string;
  freshDeskTicketId?: number | string;
  onDeletePress: (val: POLines[]) => void;
  importSource: string;
  onInfoModalOpenPress?: (val: any) => void;
  orderSummary?: ComOrderData;
}

export const PoProductsList: React.FC<PoProductsListProps> = ({
  data,
  poFileId,
  freshDeskTicketId,
  onDeletePress,
  importSource,
  onInfoModalOpenPress,
  orderSummary,
}) => {
  const { polines } = useGroupPoData<POLines>(data, importSource);

  return polines.map((val, index) => {
    return (
      <CfaDivisionListItem
        key={index}
        index={index}
        isLastItem={polines?.length - 1}
        activeOrder={true}
        splitId={val.splitBy}
        list={val.subRows}
        renderListItem={({ item, isLastItem, index }) => {
          const selectedOrder = {
            id: item?.productVariantId,
            orderId: item?.orderId,
            orderLineId: item?.orderLineId,
            poFileLineId: item?.poFileLineId,
            poFileId: poFileId || item?.poFileId,
            minOrderQty: item?.MOQ,
            packSize: item?.product?.packSize,
            quantity:
              item?.status === PoFileTemplateStatus.ORDER_CREATED
                ? item?.quantity
                : 0,
            modeOfOrder: importSource,
            productVariantId: item?.productVariantId,
          };
          return (
            <PoDetailsProductListItem
              item={item}
              name={item?.productVariant?.translations[0]?.name ?? '-'}
              code={item?.productVariant?.sku}
              gstPercent={
                item?.taxLines && !_.isEmpty(item?.taxLines)
                  ? `${Number(item?.taxLines[0]?.taxCategory.split('-')[1])}% `
                  : ''
              }
              gstPrice={
                Number(item?.linePriceWithTax) - Number(item?.linePrice)
              }
              uploadedProductName={item?.uploadedProductName}
              orderedAmt={Number(item?.proratedLinePriceWithTax)}
              pts={Number(item?.unitPrice)}
              tag={item?.divisionName}
              index={index}
              promotionId={item?.promotionId}
              promotionPrice={Number(item?.discountedLinePrice)}
              selectedOrder={selectedOrder}
              freshDeskTicketId={freshDeskTicketId}
              lineStatus={item?.status}
              isLastItem={isLastItem}
              discountAmount={String(
                ((item?.unitPrice * item?.quantity) / 100) *
                  Number(item?.lineDiscount?.discount)
              )}
              isPercentDiscount={item?.lineDiscount?.discountType === 'percent'}
              lineDiscount={item?.lineDiscount}
              onInfoModalOpenPress={() => onInfoModalOpenPress(item)}
              promotionNames={item?.promotionNames}
              orderSummary={orderSummary}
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
