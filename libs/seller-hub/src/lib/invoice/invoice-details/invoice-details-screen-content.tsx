import React, { useEffect } from 'react';
import './invoice-details-screen-content.scss';
import { useInvoiceDetails } from '../hooks';
import { ListSkeleton } from '../../components';
import { InvoiceCard } from '../invoice-card';
import { InvoiceDetails } from './invoice-details';
import { Invoice } from '@zonofi/zono-money-store';

export interface InvoiceDetailsScreenContentProps {
  updateInvoiceDetails?: (invoice: Invoice) => void;
}
export const InvoiceDetailsScreenContent: React.FC<
  InvoiceDetailsScreenContentProps
> = ({ updateInvoiceDetails = () => {} }) => {
  const { invoiceDetails, invoiceDetailsRes } = useInvoiceDetails();

  useEffect(() => {
    if (invoiceDetails && updateInvoiceDetails) {
      updateInvoiceDetails(invoiceDetails);
    }
  }, [invoiceDetails]);

  return invoiceDetailsRes?.isLoading ? (
    <ListSkeleton />
  ) : (
    <div className="invoice-details-screen">
      {invoiceDetailsRes?.isSuccess && (
        <InvoiceCard invoiceItem={invoiceDetailsRes?.data} showShare={false} />
      )}
      {invoiceDetails && <InvoiceDetails invoiceDetails={invoiceDetails} />}
    </div>
  );
};
