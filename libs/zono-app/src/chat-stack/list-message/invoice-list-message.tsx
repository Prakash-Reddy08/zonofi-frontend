import React from 'react';
import { DataKeys, ListMessageWrapper } from './list-mesage-wrapper';
import { InvoiceListMessageItem } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';

interface InvoiceListMessageProps {
  data: InvoiceListMessageItem[];
  isOwn?: boolean;
  fname: string;
  latestTimeToken: string;
  isForwarded?:boolean
}

export const InvoiceListMessage: React.FC<InvoiceListMessageProps> = ({
  data,
  isOwn = false,
  fname,
  latestTimeToken,
  isForwarded
}) => {
  const dataKeys: DataKeys[] = [
    { keyName: 'docNumber', isTitle: true },
    {
      keyName: 'dueDate',
      format: (val) => `Due Date: ${moment(val).format('Do MMM')}`,
    },
    {
      keyName: 'invoiceAmount',
      format: (val) => `Amount: ${getFormattedAmount(Number(val))}`,
    },
  ];
  return (
    <ListMessageWrapper<InvoiceListMessageItem>
      isOwn={isOwn}
      headerText={`Sent ${data?.length} Latest Invoices:`}
      title={'🧾Invoices:'}
      data={data}
      dataKeys={dataKeys}
      fname={fname}
      latestTimeToken={latestTimeToken}
      isForwarded={isForwarded}
    />
  );
};
