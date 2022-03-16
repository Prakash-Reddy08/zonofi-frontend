import React from 'react';

import { ScrollView, useWindowDimensions, StyleSheet, View } from 'react-native';

import { colors } from '@zonofi/design-system';
import {
  InvoiceList,
  OutstandingPaymentCard,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import LinearGradient from 'react-native-linear-gradient';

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
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
    >
      {/* <ScrollView
      contentContainerStyle= {{ height: hp(100), alignItems: 'center'}}> */}
      <View
        style={{ height: hp(100), alignItems: 'center', flex: 1}}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard
          navigateToOutstandingPaymentScreen={() => {
            navigateToOutstandingPaymentScreen();
          }}
        />
        <InvoiceList
          navigateToInvoiceScreen={(invoiceId) => {
            navigateToInvoiceScreen(invoiceId);
          }}
        />
      </View>
      {/* </ScrollView> */}
    </LinearGradient>
  );
};
