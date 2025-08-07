import React from 'react';
import './payment-customer-info.scss';
import { isEmpty } from 'lodash';
import { View, Text } from '../../common';
import { getPaymentStatusIcon } from '../helper';
import { StatusBadge } from '../../components';
import { getPaymentStatusStyle, getPaymentStatusText } from '../../helper';

interface PaymentCustomerInfoProps {
  paymentCustInfo: {
    paymentRefCode?: string;
    customerName?: string;
    status?: string;
  };
}

export const PaymentCustomerInfo: React.FC<PaymentCustomerInfoProps> = ({
  paymentCustInfo,
}) => {
  if (isEmpty(paymentCustInfo)) return null;

  return (
    <View className="payment-card-view">
      <View className="payment-card-view--left">
        <img src={getPaymentStatusIcon(paymentCustInfo?.status ?? '')} />{' '}
        <View className="payment-card-text">
          <Text className="payment-card-text--ref font-semibold">
            {paymentCustInfo?.paymentRefCode ?? 'N/A'}
          </Text>
          {paymentCustInfo?.customerName && (
            <Text className="payment-card-text--customer font-semibold">
              {`By ${paymentCustInfo?.customerName}`}
            </Text>
          )}
        </View>
      </View>
      <StatusBadge
        status={getPaymentStatusText(paymentCustInfo?.status ?? '')}
        style={getPaymentStatusStyle(paymentCustInfo?.status ?? '')}
      />
    </View>
  );
};
