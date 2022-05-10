import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { ErrorVariants, Strings } from '@zonofi/helpers';
import { ToastComponent, LinearBackgroundWrapper } from '@zonofi/design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  PaymentForm,
  PaymentInfoCards,
  PaymentSuccessCard,
  PayNowButton,
} from '@zonofi/payment-stack';

export const PaymentScreen: React.FC = () => {
  const [errorMsg, setErrorMsg] = useState('');
  const [errorType, setErrorType] = useState(ErrorVariants.DANGER);
  const [openToast, setOpenToast] = useState(false);
  const [responseStatus, setResponseStatus] = useState('');

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          height: hp(90),
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={styles.viewStyle}>
          <PaymentForm />
          <PaymentInfoCards />
        </View>
        <View style={styles.buttonStyle}>
          <PayNowButton
            setErrorMsg={setErrorMsg}
            setErrorType={setErrorType}
            setOpenToast={setOpenToast}
            setResponseStatus={setResponseStatus}
          />
        </View>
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
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    width: wp('95%'),
    marginBottom: hp(3),
  },
  viewStyle: {
    width: wp(90),
  },
});
