import React, { useMemo } from 'react';
import './payment-card.scss';
import { TouchableOpacity } from '../../common';
import { Payment } from '@zonofi/zono-money-store';
import { Divider, KeyValuePair, StatusBadge } from '../../components';
import { getPaymentStatusStyle, getPaymentStatusText } from '../../helper';
import { DividerColorVariant } from '../../constants';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { getPaymentStatusIcon } from '../helper';

interface PaymentCardProps {
  item: Payment;
  onCardPress?: (item: Payment) => void;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({
  item,
  onCardPress,
}) => {
  const paymentValueInfo = useMemo(
    () => [
      {
        id: 0,
        title: 'Payment Date',
        value: item?.paymentDate
          ? moment(item.paymentDate).format('MMMM DD, YYYY')
          : 'N/A',
      },
      {
        id: 1,
        title: 'Type of Payment',
        value: item?.paymentMode ?? 'N/A',
      },
      {
        id: 2,
        title: 'Amount Paid',
        value:
          getCalculatedAmount(item?.amountPaid?.toString() || '0', true) ??
          'N/A',
      },
    ],
    [item?.paymentDate, item?.paymentMode, item?.amountPaid]
  );

  return (
    <TouchableOpacity
      className="payment-card-container"
      onPress={() => onCardPress?.(item)}
    >
      <div className="payment-card-view-v1">
        <div className="payment-card-view-v1--left">
          <img src={getPaymentStatusIcon(item?.status ?? '')} alt="" />
          <div className="payment-card-text">
            <span className="payment-card-text--ref font-semibold">
              {item?.paymentRefCode}
            </span>
            {item?.customerName && (
              <span className="payment-card-text--customer font-semibold">{`By ${item?.customerName}`}</span>
            )}
          </div>
        </div>
        <StatusBadge
          status={getPaymentStatusText(item?.status ?? '')}
          style={getPaymentStatusStyle(item?.status ?? '')}
        />
      </div>
      <Divider
        colorVariant={DividerColorVariant.SECONDARY}
        className="divider-style"
      />

      <div className="payment-card-view-v2">
        {paymentValueInfo.map((info) => (
          <KeyValuePair key={info.id} title={info.title} value={info.value} />
        ))}
      </div>
    </TouchableOpacity>
  );
};
