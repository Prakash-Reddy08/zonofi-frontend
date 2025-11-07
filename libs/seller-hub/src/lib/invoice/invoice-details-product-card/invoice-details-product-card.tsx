import React from 'react';
import './invoice-details-product-card.scss';
import { Text, View } from '../../common';
import { InvoiceLine } from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { Divider } from '../../components';
import { ReactComponent as OfferIcon } from '@zonofi/svg-icons/offer.svg';

interface InvoiceDetailsProductCardProps {
  invoiceDetailsItem: InvoiceLine;
}
export const InvoiceDetailsProductCard: React.FC<
  InvoiceDetailsProductCardProps
> = ({ invoiceDetailsItem }) => {
  return (
    <div className="invoice-details-product-card">
      <div className="invoice-details-product-card-sku font-semibold">
        <span className="invoice-details-product-card-sku-text">
          SKU:{' '}
          {invoiceDetailsItem?.skuCode?.length
            ? invoiceDetailsItem?.skuCode
            : invoiceDetailsItem?.sku}
        </span>
        {invoiceDetailsItem?.lineDiscount > 0 && (
          <OfferIcon width={16} height={16} />
        )}
      </div>
      <div className="invoice-details-product-card-title">
        <span className="invoice-details-product-card-title-text font-semibold">
          {invoiceDetailsItem?.productTitle}
        </span>
      </div>
      <div className="invoice-details-product-card-data">
        <span className="invoice-details-product-card-data-bp font-regular">
          Buying Price:{' '}
          <span className="invoice-details-product-card-data-bp-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.PTR, true)}
          </span>
        </span>
        <span className="invoice-details-product-card-bullet font-regular">
          •
        </span>
        <span className="invoice-details-product-card-data-qty font-regular">
          Order Qty:{' '}
          <span className="invoice-details-product-card-data-qty-num font-semibold">
            {invoiceDetailsItem?.orderedQuantity}
          </span>
        </span>
        <span className="invoice-details-product-card-bullet font-regular">
          •
        </span>
        <span className="invoice-details-product-card-data-gst font-semibold">
          GST{' '}
          <span className="invoice-details-product-card-data-gst-rate font-regular">
            {invoiceDetailsItem?.GSTRate ?? 0}%:
          </span>{' '}
          <span className="invoice-details-product-card-data-gst-amt font-regular">
            {getFormattedAmount(invoiceDetailsItem?.taxApplied, true)}
          </span>
        </span>
      </div>
      <Divider colorVariant="primary" />
      <div className="invoice-details-product-card-invoice-data">
        <span className="invoice-details-product-card-invoice-data-total font-regular">
          Total:{' '}
          <span className="invoice-details-product-card-invoice-data-total-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.lineTotalWithTax, true)}
          </span>
        </span>
        <span className="invoice-details-product-card-bullet font-regular">
          •
        </span>
        <span className="invoice-details-product-card-invoice-data-invoice font-regular">
          Invoice Amt:{' '}
          <span className="invoice-details-product-card-invoice-data-invoice-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.InvoicePTR, true)}
          </span>
        </span>
        <span className="invoice-details-product-card-bullet font-regular">
          •
        </span>
        <span className="invoice-details-product-card-invoice-data-items font-regular">
          Invoice Items:{' '}
          <span className="invoice-details-product-card-invoice-data-items-qty font-semibold">
            {invoiceDetailsItem?.invoicedQuantity}
          </span>
        </span>
      </div>
    </div>
  );
};
