import React from 'react';
import './payment-invoice-card.scss';
import { View } from '../../common';
import { InvoiceCard } from '../../invoice';
import { Invoice } from '@zonofi/zono-money-store';
import { PaymentHeaderCard } from '../payment-header';

interface PaymentInvoiceCardProps {
  paymentInvoice: Invoice[];
}

export const PaymentInvoiceCard: React.FC<PaymentInvoiceCardProps> = ({
  paymentInvoice,
}) => {
  return (
    <View>
      <PaymentHeaderCard
        title={'SELECT INVOICES'}
        subtitle={'Linked payment to outstanding invoices'}
      />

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
