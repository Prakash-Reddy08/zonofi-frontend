import React from 'react';

import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';

import {
  BackButton,
  colors,
  Header,
  LinearBackgroundWrapper,
} from '@zonofi/design-system';
import {
  InvoiceList,
  InvoiceListCard,
  InvoiceListVariants,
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
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
      >
        <Header headerLeft={<BackButton />} />
        <VendorInfoCard />
        <OutstandingPaymentCard
          navigateToOutstandingPaymentScreen={() => {
            navigateToOutstandingPaymentScreen();
          }}
        />
        <InvoiceListCard
          variant={InvoiceListVariants.invoice_details}
          navigateToListItem={(invoiceId) => navigateToInvoiceScreen(invoiceId)}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
