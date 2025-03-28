import React from 'react';
import { FlatList } from 'react-native';
import { PaymentFieldKeys } from '../../types';
import { PaymentDetailItem } from './payment-detail-item';

interface PaymentDetailsListProps {
  data: [string, string][];
  fields: Array<{ key: PaymentFieldKeys; label: string }>;
  onPaymentModeModal?: () => void;
}

export const PaymentDetailsList: React.FC<PaymentDetailsListProps> = ({
  data,
  fields,
  onPaymentModeModal,
}) => {
  const getItemType = (key: string) => {
    const lowerKey = key.toLowerCase();
    if (
      lowerKey.includes('mode') ||
      lowerKey.includes('date') ||
      lowerKey.includes('time')
    ) {
      return 'no-text';
    }
    return 'text';
  };

  const onPaymentFieldPress = (
    item: { key: PaymentFieldKeys; label: string } | undefined,
    type: string
  ) => {
    if (item?.key.toLowerCase().includes('mode') && type === 'no-text') {
      onPaymentModeModal?.();
    }
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(item, index) => `detail_${index}_${item[0]}`}
      renderItem={({ item, index }) => (
        <PaymentDetailItem
          item={item}
          fields={fields}
          isLast={index === data?.length - 1}
          type={getItemType(item[0])}
          onPaymentFieldPress={onPaymentFieldPress}
        />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
};
