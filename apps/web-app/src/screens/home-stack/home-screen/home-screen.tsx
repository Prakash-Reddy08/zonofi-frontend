import React from 'react';

import {
  ScrollView,
  useWindowDimensions,
  StyleSheet,
  Text,
} from 'react-native';

import { colors, fontConfig, Header, SVGS } from '@zonofi/design-system';
import {
  CardVariant,
  InvoiceList,
  OutstandingPaymentCard,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';

import { CombinedInvoiceList, HomeHeader } from '@zonofi/home-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';
import { isWeb, WEBROUTES } from '@zonofi/helpers';

export const HomeScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();

  const navigateToInvoiceScreen = (invoiceId: string) => {
    navigate(`${WEBROUTES.INVOICE_SCREEN}/${invoiceId}`);
  };
  const navigateToOutstandingPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };
  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
    >
      <ScrollView
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
      >
        <HomeHeader />
        <OutstandingPaymentCard
          variant={CardVariant.without_button}
          navigateToOutstandingPaymentScreen={() => {
            navigateToOutstandingPaymentScreen();
          }}
        />
        <CombinedInvoiceList />
      </ScrollView>
    </LinearGradient>
  );
};
