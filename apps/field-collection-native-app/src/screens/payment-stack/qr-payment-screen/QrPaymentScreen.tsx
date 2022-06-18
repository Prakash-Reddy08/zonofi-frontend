import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View } from 'react-native';

export const QRPaymentScreen: React.FC<
  PaymentStackNavProps<'QRPaymentScreen'>
> = ({ route, navigation }) => {
  return (
    <View>
      <Text>QRPaymentScreen</Text>
    </View>
  );
};
