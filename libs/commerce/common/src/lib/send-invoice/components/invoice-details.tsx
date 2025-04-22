import React from 'react';
import { SendInvoice } from '../common/interface';

interface InvoiceDetailsProps {
  invoice: SendInvoice;
}

export const InvoiceDetails: React.FC<InvoiceDetailsProps> = ({ invoice }) => {
  return (
    <div className="invoice-details">
      <span className="invoice-details-header primary-font-semibold">
        Invoice Details
      </span>
      <div className="invoice-details-body">
        <div className="invoice-details-body-item">
          <span className="invoice-details-body-item-heading">
            Invoice Amount
          </span>
          <span className="invoice-details-body-item-text invoice-amount">
            {invoice?.invoiceAmount || '-'}
          </span>
        </div>
        <div className="invoice-details-body-item">
          <span className="invoice-details-body-item-heading">
            Received Amount
          </span>
          <span className="invoice-details-body-item-text received-amount">
            {invoice?.receivedAmount || '-'}
          </span>
        </div>
        <div className="invoice-details-body-item">
          <span className="invoice-details-body-item-heading">
            Balance Amount
          </span>
          <span className="invoice-details-body-item-text balance-amount">
            {invoice?.balanceAmount || '-'}
          </span>
        </div>
        <div className="invoice-details-body-item">
          <span className="invoice-details-body-item-heading">
            Invoice Raised By
          </span>
          <span className="invoice-details-body-item-text raised-by">
            {invoice?.raisedBy}
          </span>
        </div>
        <div className="invoice-details-body-item">
          <span className="invoice-details-body-item-heading">LR Number</span>
          <span className="invoice-details-body-item-text lr-number">
            {invoice?.lrNumber}
          </span>
        </div>
        <div className="invoice-details-body-item">
          <span className="invoice-details-body-item-heading">Attachments</span>
          <span className="invoice-details-body-item-text attachments">
            '-'
          </span>
        </div>
      </div>
    </div>
  );
};
