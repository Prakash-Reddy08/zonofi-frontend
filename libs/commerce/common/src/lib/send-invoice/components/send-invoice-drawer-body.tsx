import React from 'react';
import { InvoiceDetails } from './invoice-details';
import { InvoicedProducts } from './invoiced-products';
import { SendInvoice } from '../common/interface';

interface SendInvoiceDrawerBodyProps {
  data: any;
  invoice: SendInvoice;
}

export const SendInvoiceDrawerBody: React.FC<SendInvoiceDrawerBodyProps> = ({
  data,
  invoice,
}) => {
  return (
    <div className="send-invoice-drawer-body">
      <InvoiceDetails invoice={invoice} />
      <InvoicedProducts data={data} />
    </div>
  );
};
