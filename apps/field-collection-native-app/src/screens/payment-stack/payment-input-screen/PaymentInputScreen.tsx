import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View } from 'react-native';

export const PaymentInputScreen: React.FC<
  PaymentStackNavProps<'PaymentInputScreen'>
> = ({ route, navigation }) => {
  return (
    <View>
      <Text>PaymentInputScreen</Text>
    </View>
  );
};
