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

export const VendorPaymentScreen: React.FC<
  VendorStackNavProps<'VendorPaymentScreen'>
> = ({ navigation }) => {
  const navigateToUPIScreen = () => {
    navigation.navigate(ROUTES.UPI_OPTIONS_SCREEN);
  };
  const [errorMsg, setErrorMsg] = useState('');
  const [errorType, setErrorType] = useState(ErrorVariants.DANGER);
  const [openToast, setOpenToast] = useState(false);
  const [responseStatus, setResponseStatus] = useState('');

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
            setErrorMsg={setErrorMsg}
            setErrorType={setErrorType}
            setOpenToast={setOpenToast}
            setResponseStatus={setResponseStatus}
            triggerNavigation={navigateToUPIScreen}
          />
          {
            <ToastComponent
              bodyText={errorMsg}
              headerText={responseStatus}
              dismiss={() => {
                setOpenToast(false);
              }}
              trigger={openToast}
              variant={errorType}
            />
          }
        </View>
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
