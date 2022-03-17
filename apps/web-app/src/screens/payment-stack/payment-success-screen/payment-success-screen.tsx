import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
  View,
} from 'react-native';
import { persistor, store } from '@zonofi/store';
import {
  BackButton,
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  Header,
  ZonoLogo,
} from '@zonofi/design-system';
import {
  CardVariant,
  OutstandingPaymentCard,
  InvoiceCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Strings, WEBROUTES } from '@zonofi/helpers';
import {
  AddBankAccountCard,
  DownloadCard,
  PaymentSuccessCard,
  TripCard,
} from '@zonofi/payment-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface PaymentSuccessScreenProps {}

export const PaymentSuccessScreen: React.FC<PaymentSuccessScreenProps> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();
  const order_id = searchParams.get('order_id');
  const navigate = useNavigate();
  const navigateToAddBankAccountScreen = (selectedOption: string) => {
    navigate(
      `${WEBROUTES.ADD_BANK_DETAILS_SCREEN}?selectedOption=${selectedOption}`
    );
  };
  const goBack = () => navigate(-1);

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp('100%'), width: width }}
    >
      <Header headerLeft={<BackButton goBack={goBack} />} />
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <PaymentSuccessCard paymentId={order_id} />
        <AddBankAccountCard
          navigateToAddBankAccount={navigateToAddBankAccountScreen}
        />
        <DownloadCard />
        <TripCard />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
    marginBottom:hp('12%')
  },
});
