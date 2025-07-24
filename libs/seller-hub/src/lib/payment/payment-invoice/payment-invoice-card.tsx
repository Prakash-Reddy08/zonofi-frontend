import React from 'react';
import './payment-invoice-card.scss';
import { View, Text } from '../../common';
import { InvoiceCard } from '../../invoice';
import { Invoice } from '@zonofi/zono-money-store';

interface PaymentInvoiceCardProps {
  paymentInvoice: Invoice[];
}

export const PaymentInvoiceCard: React.FC<PaymentInvoiceCardProps> = ({
  paymentInvoice,
}) => {
  return (
    <View>
      <View>
        <Text className="payment-detail-header font-semibold">
          {'SELECT INVOICES'}
        </Text>
        <Text className="payment-detail-sub-header font-regular">
          {'Linked payment to outstanding invoices'}
        </Text>
      </View>

      <View className="payment-details-invoice-container">
        {paymentInvoice?.map((invoiceItem) => (
          <InvoiceCard
            key={invoiceItem.id}
            invoiceItem={invoiceItem}
            isDisable
          />
        ))}
      </View>
    </View>
  );
};
