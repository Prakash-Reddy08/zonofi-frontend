import React from 'react';
import { DataKeys, ListMessageWrapper } from './list-mesage-wrapper';
import { SchemeListMessageItem } from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import { Strings } from '../../constants';

interface SchemeListMessageProps {
  data: SchemeListMessageItem[];
  text: string;
  isOwn?: boolean;
  onProductDetails: (id: string) => void;
  fname: string;
  latestTimeToken: string;
  isForwarded?: boolean;
}

export const SchemeListMessage: React.FC<SchemeListMessageProps> = ({
  data,
  isOwn = false,
  text,
  onProductDetails,
  fname,
  latestTimeToken,
  isForwarded,
}) => {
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
      fname={fname}
      //   onItemClick={onProductDetails}
      latestTimeToken={latestTimeToken}
      extraText={Strings.EXTRA_SCHEME_TEXT}
      isForwarded={isForwarded}
    />
  );
};
