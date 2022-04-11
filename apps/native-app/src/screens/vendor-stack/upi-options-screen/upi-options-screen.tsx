import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { ScrollView } from 'react-native-gesture-handler';
import { UpiOptions } from '@zonofi/payment-stack';

export const UpiOptionsScreen: React.FC<
  VendorStackNavProps<'UpiOptionsScreen'>
> = ({ navigation }) => {
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <UpiOptions />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
