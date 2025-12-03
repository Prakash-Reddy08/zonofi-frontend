import React from 'react';
import { Invoice } from '@zonofi/zono-money-store';
import './invoice-list.scss';

export const InvoiceList: React.FC<{
  invoiceList: Invoice[];
}> = ({ invoiceList }) => {
  return invoiceList?.map((invoice, idx) => {
    return (
      <div key={idx} className="invoice-list-item">
        <div></div>
      </div>
    );
  });
};
