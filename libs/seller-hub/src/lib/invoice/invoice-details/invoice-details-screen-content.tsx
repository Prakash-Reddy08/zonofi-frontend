import React from 'react';
import './invoice-details-screen-content.scss';
import { useInvoiceDetails } from '../hooks';
import { ListSkeleton } from '../../components';
import { InvoiceCard } from '../invoice-card';
import { InvoiceDetails } from './invoice-details';

export interface InvoiceDetailsScreenContentProps {
  invoiceDocBlob: Blob | null;
  setInvoiceDocBlob: (blob: Blob) => void;
}
export const InvoiceDetailsScreenContent: React.FC<
  InvoiceDetailsScreenContentProps
> = ({ invoiceDocBlob, setInvoiceDocBlob }) => {
  const { invoiceDetails, invoiceDetailsRes } = useInvoiceDetails({
    invoiceDocBlob,
    setInvoiceDocBlob,
  });

  return invoiceDetailsRes?.isLoading ? (
    <ListSkeleton />
  ) : (
    <div className="invoice-details-screen">
      {invoiceDetailsRes?.isSuccess && (
        <InvoiceCard invoiceItem={invoiceDetailsRes?.data} />
      )}
      {invoiceDetails && <InvoiceDetails invoiceDetails={invoiceDetails} />}
    </div>
  );
};
