import React from 'react';
import './invoice-status-badge.scss';
import { Text, View } from '../../common';
import { getInvoiceStatus, getInvoiceStatusStyle } from '../../helper';

interface InvoiceStatusBadgeProps {
  invoiceStatus: string;
}

export const InvoiceStatusBadge: React.FC<InvoiceStatusBadgeProps> = ({
  invoiceStatus,
}) => {
  const style = getInvoiceStatusStyle(invoiceStatus);
  return (
    <View className={`invoice-status-badge ${style.backgroundClass}`}>
      <Text
        className={`invoice-status-badge-text font-medium ${style.textClass}`}
      >
        {getInvoiceStatus(invoiceStatus)}
      </Text>
    </View>
  );
};
