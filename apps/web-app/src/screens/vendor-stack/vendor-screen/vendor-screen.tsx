import React from 'react';

import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';

import { colors, Shimmer_PlaceHolder } from '@zonofi/design-system';
import {
  InvoiceList,
  OutstandingPaymentCard,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';
// import ShimmerPlaceHolder from 'react-native-shimmer-placeholder'
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';
import { WEBROUTES } from '@zonofi/helpers';
export const VendorScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();

  const navigateToInvoiceScreen = (invoiceId: string) => {
    navigate(`${WEBROUTES.INVOICE_SCREEN}/${invoiceId}`);
  };
  const navigateToOutstandingPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };
  return (
    <ScrollView contentContainerStyle={{ height: hp(100) }}>
      <LinearGradient
        colors={[
          colors.blackLinearGradient.firstcolor,
          colors.blackLinearGradient.secondcolor,
        ]}
        style={{ alignItems: 'center', minHeight: hp(100) }}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard
          navigateToOutstandingPaymentScreen={() => {
            navigateToOutstandingPaymentScreen();
          }}
        />
        {/* <Shimmer_PlaceHolder duration={300}> */}
        <InvoiceList
          navigateToInvoiceScreen={(invoiceId) => {
            navigateToInvoiceScreen(invoiceId);
          }}
        />
        {/* </Shimmer_PlaceHolder> */}
      </LinearGradient>
    </ScrollView>
  );
};
