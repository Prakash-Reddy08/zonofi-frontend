import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { ErrorVariants, WEBROUTES } from '@zonofi/helpers';
import { ToastComponent, LinearBackgroundWrapper } from '@zonofi/design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  PaymentForm,
  PaymentInfoCards,
  PayNowButton,
} from '@zonofi/payment-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Toast } from '@zonofi/store';

export const PaymentScreen: React.FC = () => {
  const [paymentError, setPaymentError] = useState<Toast>({
    message: '',
    type: ErrorVariants.WARNING,
    canDisplay: false,
    responseStatus: '',
  });
  const navigate = useNavigate();
  const navigateToOffersScreen = () => {
    navigate(WEBROUTES.OFFERS);
  };

  const [searchParams] = useSearchParams();

  return (
    <LinearBackgroundWrapper navigation={WEBROUTES.VENDOR_SCREEN}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          height: hp(90),
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={styles.viewStyle}>
          <PaymentForm
            paymentRequestId={searchParams?.get('paymentRequestId')}
            setPaymentError={(error) => setPaymentError(error)}
          />
          <PaymentInfoCards triggerNavigation={navigateToOffersScreen} />
        </View>
        <View style={styles.buttonStyle}>
          <PayNowButton 
          triggerNavigation={() => {navigate(WEBROUTES.UPI_PAYMENT_OPTIONS_SCREEN)}}
          setPaymentError={(error) => setPaymentError(error)} />
        </View>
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
