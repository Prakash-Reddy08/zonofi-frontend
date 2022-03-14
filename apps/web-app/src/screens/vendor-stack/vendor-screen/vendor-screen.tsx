import React from 'react';

import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';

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
import { getCustomerInvite, store } from '@zonofi/store';

export const VendorScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();
  const customerInviteData = getCustomerInvite(store.getState());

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
        <VendorInfoCard 
        sellerWorkspaceId={customerInviteData.seller?.workspaceId}
        />
        <OutstandingPaymentCard
          navigateToOutstandingPaymentScreen={() => {
            navigateToOutstandingPaymentScreen();
          }}
          buyerWorkspaceId={customerInviteData.buyer?.workspaceId}
          sellerWorkspaceId={customerInviteData.seller?.workspaceId}
        />
        <InvoiceList
          navigateToInvoiceScreen={(invoiceId) => {
            navigateToInvoiceScreen(invoiceId);
          }}
          buyerWorkspaceId={customerInviteData.buyer?.workspaceId}
          sellerWorkspaceId={customerInviteData.seller?.workspaceId}
        />
      </ScrollView>
    </LinearGradient>
  );
};
