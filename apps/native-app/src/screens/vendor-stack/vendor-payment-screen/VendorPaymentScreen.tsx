import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useState } from 'react';
import { View } from 'react-native';
import { ErrorVariants, ROUTES } from '@zonofi/zono-money-helpers';
import {
  LinearBackgroundWrapper,
  ToastComponent,
} from '@zonofi/zono-money-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

import {
  PaymentForm,
  PaymentInfoCards,
  PayNowButton,
} from '@zonofi/zono-money-payment-stack';
import { ScrollView } from 'react-native-gesture-handler';
import { Toast } from '@zonofi/zono-money-store';

export const VendorPaymentScreen: React.FC<
  VendorStackNavProps<'VendorPaymentScreen'>
> = ({ navigation, route }) => {
  const navigateToUPIScreen = () => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.UPI_OPTIONS_SCREEN,
    });
  };
  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={{
          justifyContent: 'space-between',
          height: hp(90),
        }}
      >
        <View>
          <PaymentForm />
          <PaymentInfoCards />
        </View>
        <View>
          <PayNowButton
            // setPaymentError={(error) => setPaymentError(error)}
            triggerNavigation={navigateToUPIScreen}
          />
        </View>
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
