import React from 'react';
import { DataKeys, ListMessageWrapper } from './list-message-wrapper';
import { InvoiceListMessageItem } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/shared';

interface InvoiceListMessageProps {
  data: InvoiceListMessageItem[];
}

export const InvoiceListMessage: React.FC<InvoiceListMessageProps> = ({
  data,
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
      headerText={`Sent ${data?.length} Latest Invoices:`}
      title={'🧾Invoices:'}
      data={data}
      dataKeys={dataKeys}
    />
  );
};
