import { POLineData } from '@zonofi/seller-rtk-store';
import React from 'react';
import { useGroupPoData } from '../helpers';
import { CfaDivisionListItem } from '../order-stack';
import { PoDetailsProductListItem } from './po-details-product-list-item';

interface PoProductsListProps {
  data: POLineData[];
  poFileId: string;
  freshDeskTicketId?: number;
  onDeletePress: (val: POLineData[]) => void;
}

export const PoProductsList: React.FC<PoProductsListProps> = ({
  data,
  poFileId,
  freshDeskTicketId,
  onDeletePress,
}) => {
  const { polines } = useGroupPoData<POLineData>(data);

  return polines.map((val, index) => {
    return (
      <CfaDivisionListItem
        key={index}
        activeOrder={true}
        splitId={val.splitBy}
        list={val.subRows}
        renderListItem={({ item }) => (
          <PoDetailsProductListItem
            name={item?.product?.description}
            code={item?.product?.sku}
            gstPercent={
              item?.taxCategory?.includes('-')
                ? item?.taxCategory.split('-')[1]
                : ''
            }
            gstPrice={Number(item?.linePriceWithTax) - Number(item?.linePrice)}
            orderedAmt={Number(item?.proratedLinePriceWithTax)}
            pts={Number(item?.unitPrice)}
            tag={item?.divisionName}
            promotionId={item?.promotionId}
            promotionPrice={Number(item?.discountedLinePrice)}
            selectedOrder={{
              id: item?.product?.productVariantId,
              orderLineId: item?.orderLineId,
              poFileLineId: item?.id,
              poFileId: poFileId || item?.poFileId,
              minOrderQty: item?.product?.MOQ,
              packSize: item?.product?.packSize,
            }}
            freshDeskTicketId={freshDeskTicketId}
            lineStatus={item?.status}
          />
        )}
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
