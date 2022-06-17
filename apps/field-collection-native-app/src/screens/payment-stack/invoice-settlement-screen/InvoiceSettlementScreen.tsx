import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View } from 'react-native';

export const InvoiceSettlementScreen: React.FC<
  PaymentStackNavProps<'InvoiceSettlementScreen'>
> = ({ route, navigation }) => {
  return (
    <View>
      <Text>InvoiceSettlementScreen</Text>
    </View>
  );
};
