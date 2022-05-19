import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useState } from 'react';
import { View } from 'react-native';
import { ErrorVariants, ROUTES } from '@zonofi/helpers';
import { LinearBackgroundWrapper, ToastComponent } from '@zonofi/design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

import {
  PaymentForm,
  PaymentInfoCards,
  PayNowButton,
} from '@zonofi/payment-stack';
import { ScrollView } from 'react-native-gesture-handler';
import { Toast } from '@zonofi/store';

export const VendorPaymentScreen: React.FC<VendorStackNavProps<
  'VendorPaymentScreen'
>> = ({ navigation, route }) => {
  const navigateToUPIScreen = () => {
    navigation.navigate(ROUTES.UPI_OPTIONS_SCREEN);
  };
  const [paymentError, setPaymentError] = useState<Toast>({
    message: '',
    type: ErrorVariants.WARNING,
    canDisplay: false,
    responseStatus: '',
  });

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
            setPaymentError={(error) => setPaymentError(error)}
            triggerNavigation={navigateToUPIScreen}
          />
          {
            <ToastComponent
              bodyText={paymentError?.message}
              headerText={paymentError.responseStatus}
              dismiss={() => {
                setPaymentError((paymentError) => ({
                  ...paymentError,
                  canDisplay: false,
                }));
              }}
              trigger={paymentError.canDisplay}
              variant={paymentError.type}
            />
          }
        </View>
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
