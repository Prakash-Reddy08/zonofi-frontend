import React from 'react';
import { DataKeys, ListMessageWrapper } from './list-message-wrapper';
import { SchemeListMessageItem } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';

interface SchemeListMessageProps {
  data: SchemeListMessageItem[];
  text: string;
  isOwn?: boolean;
  onProductDetails: (id: string) => void;
}

export const SchemeListMessage: React.FC<SchemeListMessageProps> = ({
  data,
  isOwn = false,
  text,
  onProductDetails,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const dataKeys: DataKeys[] = [
    { keyName: 'title', isTitle: true },
    {
      keyName: 'pts',
      format: (val) => `Price: ${getFormattedAmount(Number(val) / 100)}`,
    },
    // { keyName: 'sku', format: (val) => `SKU: ${val}` },
    { keyName: 'minimumQty', format: (val) => `Min Qty: ${val}` },
    { keyName: 'maximumQty', format: (val) => `Max Qty: ${val}` },
    { keyName: 'discountPercentage', format: (val) => `Discount: ${val}%` },
  ];
  return (
    <ListMessageWrapper<SchemeListMessageItem>
      isOwn={isOwn}
      headerText={`Sent ${data.length} Scheme(s)`}
      title={'💲Schemes:'}
      note={text}
      data={data}
      dataKeys={dataKeys}
      // onItemClick={onProductDetails}
      extra={
        <div
          className="sub-message comms-font-size-regular"
          style={theme.fontConfig.semiBold}
        >
          Note: Copy this message and paste in the chat box and add text “Qty:
          ex:10” for each product to create order.
        </div>
      }
    />
  );
};
