import React from 'react';
import { InvoiceDetails } from './invoice-details';
import { InvoicedProducts } from './invoiced-products';
import { LineItems, SendInvoice } from '../common/interface';

interface SendInvoiceDrawerBodyProps {
  data: LineItems[];
  invoice: SendInvoice;
  isLoading: boolean;
}

export const SendInvoiceDrawerBody: React.FC<SendInvoiceDrawerBodyProps> = ({
  data,
  invoice,
  isLoading,
}) => {
  return (
    <div className="send-invoice-drawer-body">
      <InvoiceDetails invoice={invoice} isLoading={isLoading} />
      <InvoicedProducts data={data} isLoading={isLoading} />
    </div>
  );
};
