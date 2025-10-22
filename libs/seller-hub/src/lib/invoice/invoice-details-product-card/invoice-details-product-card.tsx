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
    <View className="invoice-details-product-card">
      <View className="invoice-details-product-card-sku font-semibold">
        <Text className="invoice-details-product-card-sku-text">
          SKU:{' '}
          {invoiceDetailsItem?.skuCode?.length
            ? invoiceDetailsItem?.skuCode
            : invoiceDetailsItem?.sku}
        </Text>
        {invoiceDetailsItem?.lineDiscount > 0 && (
          <OfferIcon width={16} height={16} />
        )}
      </View>
      <View className="invoice-details-product-card-title">
        <Text className="invoice-details-product-card-title-text font-semibold">
          {invoiceDetailsItem?.productTitle}
        </Text>
      </View>
      <View className="invoice-details-product-card-data">
        <Text className="invoice-details-product-card-data-bp font-regular">
          Buying Price:{' '}
          <Text className="invoice-details-product-card-data-bp-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.PTR, true)}
          </Text>
        </Text>
        <Text className="invoice-details-product-card-bullet font-regular">
          •
        </Text>
        <Text className="invoice-details-product-card-data-qty font-regular">
          Order Qty:{' '}
          <Text className="invoice-details-product-card-data-qty-num font-semibold">
            {invoiceDetailsItem?.orderedQuantity}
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
            {getFormattedAmount(invoiceDetailsItem?.taxApplied, true)}
          </Text>
        </Text>
      </View>
      <Divider colorVariant="primary" />
      <View className="invoice-details-product-card-invoice-data">
        <Text className="invoice-details-product-card-invoice-data-total font-regular">
          Total:{' '}
          <Text className="invoice-details-product-card-invoice-data-total-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.lineTotalWithTax, true)}
          </Text>
        </Text>
        <Text className="invoice-details-product-card-bullet font-regular">
          •
        </Text>
        <Text className="invoice-details-product-card-invoice-data-invoice font-regular">
          Invoice Amt:{' '}
          <Text className="invoice-details-product-card-invoice-data-invoice-amt font-semibold">
            {getFormattedAmount(invoiceDetailsItem?.InvoicePTR, true)}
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
