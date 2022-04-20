import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ErrorVariants, ROUTES, Strings } from '@zonofi/helpers';
import {
  colors,
  LinearBackgroundWrapper,
  ToastComponent,
} from '@zonofi/design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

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
  const info = [
    {
      message:
        Strings.WITH + ' 500 ' + Strings.COINS_NEAR + ' 10% ' + Strings.TRIP,
      progressBar: true,
    },
    {
      message: Strings.RUPEE_SIGN + '50 ' + Strings.CASH_BACK,
      progressBar: false,
    },
  ];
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
          <PaymentInfoCards info={info} />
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

const styles = StyleSheet.create({
  parentScrollViewContainer: {
    backgroundColor: colors.background.color,
    height: '100%',
  },
  container: {
    marginHorizontal: wp('5%'),
    marginVertical: hp('4%'),
    flex: 1,
  },
  infoCardsStyle: {
    marginHorizontal: wp('0%'),
    marginVertical: hp('2%'),
  },
  buttonStyle: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: hp('2%'),
    marginTop: hp('18%'),
  },
});
