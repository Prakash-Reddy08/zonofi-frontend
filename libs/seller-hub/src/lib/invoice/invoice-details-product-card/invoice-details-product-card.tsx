import React from 'react';
import './invoice-details-product-card.scss';
import { Text, View } from '../../common';
import { Invoice, InvoiceLine } from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { Divider } from '../../components';

interface InvoiceDetailsProductCardProps {
  invoiceDetailsItem: InvoiceLine;
  invoiceDetailsLoading: boolean;
}
export const InvoiceDetailsProductCard: React.FC<
  InvoiceDetailsProductCardProps
> = ({ invoiceDetailsItem, invoiceDetailsLoading }) => {
  return (
    <View className="invoice-details-product-card">
      <Text className="invoice-details-product-card-sku">
        {invoiceDetailsItem?.skuCode}
      </Text>
      <Text className="invoice-details-product-card-title">
        {invoiceDetailsItem?.productTitle}
      </Text>
      <View className="invoice-details-product-card-data">
        <Text className="invoice-details-product-card-data-bp font-regular">
          Buying Price:{' '}
          <Text className="invoice-details-product-card-data-bp-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.PTR)}
          </Text>
        </Text>
        <Text className="invoice-details-product-card-bullet font-regular">
          •
        </Text>
        <Text className="invoice-details-product-card-data-qty font-regular">
          Order Qty:{' '}
          <Text className="invoice-details-product-card-data-qty-num font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.orderedQuantity)}
          </Text>
        </Text>
        <Text className="invoice-details-product-card-bullet font-regular">
          •
        </Text>
        <Text className="invoice-details-product-card-data-gst font-semibold">
          GST{' '}
          <Text className="invoice-details-product-card-data-gst-rate font-regular">
            {invoiceDetailsItem?.GSTRate ?? 0}%:
          </Text>{' '}
          <Text className="invoice-details-product-card-data-gst-amt font-regular">
            {getFormattedAmount(invoiceDetailsItem?.taxApplied)}
          </Text>
        </Text>
      </View>
      <Divider colorVariant="#D9D9D9" />
      <View className="invoice-details-product-card-invoice-data">
        <Text className="invoice-details-product-card-invoice-data-total font-regular">
          Total:{' '}
          <Text className="invoice-details-product-card-invoice-data-total-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.lineTotalWithTax)}
          </Text>
        </Text>
        <Text className="invoice-details-product-card-bullet font-regular">
          •
        </Text>
        <Text className="invoice-details-product-card-invoice-data-invoice font-regular">
          Invoice Amt:{' '}
          <Text className="invoice-details-product-card-invoice-data-invoice-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.InvoicePTR)}
          </Text>
        </Text>
        <Text className="invoice-details-product-card-bullet font-regular">
          •
        </Text>
        <Text className="invoice-details-product-card-invoice-data-items font-regular">
          Invoice Items:{' '}
          <Text className="invoice-details-product-card-invoice-data-items-qty font-semibold">
            {invoiceDetailsItem?.invoicedQuantity}
          </Text>
        </Text>
      </View>
    </View>
  );
};
