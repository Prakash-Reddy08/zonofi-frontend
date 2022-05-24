import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { ScrollView } from 'react-native';
import { UpiInstructions } from '@zonofi/payment-stack';

export const UpiTimerScreen: React.FC<
  VendorStackNavProps<'UpiTimerScreen'>
> = ({ navigation }) => {
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <UpiInstructions />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
