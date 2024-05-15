import React from 'react';
import { DataKeys, ListMessageWrapper } from './list-mesage-wrapper';
import {
  PriceListMessageItem,
  ProductListForSelectedDivision,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';

interface PriceListMessageProps {
  isOwn?: boolean;
  data: ProductListForSelectedDivision[] | PriceListMessageItem[];
  text: string;
  onProductDetails: (id: string) => void;
  fname: string;
  latestTimeToken: string;
}

export const PriceListMessage: React.FC<PriceListMessageProps> = ({
  data,
  isOwn = false,
  text,
  onProductDetails,
  fname,
  latestTimeToken,
}) => {
  const dataKeys: DataKeys[] = [
    { keyName: 'name', isTitle: true },
    {
      keyName: 'price',
      format: (val) => `Price: ${getFormattedAmount(Number(val))}`,
    },
    { keyName: 'promotion' },
  ];
  return (
    <ListMessageWrapper<PriceListMessageItem | ProductListForSelectedDivision>
      isOwn={isOwn}
      headerText={`Sent ${data.length} Products Price List`}
      title={'₹ Price List for:'}
      note={text}
      data={data}
      dataKeys={dataKeys}
      fname={fname}
      onItemClick={onProductDetails}
      latestTimeToken={latestTimeToken}
      extraText={`Note: Copy this message and paste in the chat box and add text “Qty: ex:10” for each product to create order.`}
    />
  );
};
