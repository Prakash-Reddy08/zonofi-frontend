import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View } from 'react-native';

export const ManualPaymentScreen: React.FC<
  PaymentStackNavProps<'ManualPaymentScreen'>
> = ({ route, navigation }) => {
  return (
    <View>
      <Text>ManualPaymentScreen</Text>
    </View>
  );
};
