import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View } from 'react-native';

export const CheckinSuccessScreen: React.FC<
  PaymentStackNavProps<'CheckInSuccessScreen'>
> = ({ route, navigation }) => {
  return (
    <View>
      <Text>CheckinSuccessScreen</Text>
    </View>
  );
};
