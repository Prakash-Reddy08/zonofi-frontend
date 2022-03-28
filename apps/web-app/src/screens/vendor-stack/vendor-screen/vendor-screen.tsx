import React from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import {
  InvoiceListCard,
  InvoiceListVariants,
  OutstandingPaymentCard,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';
import { WEBROUTES } from '@zonofi/helpers';
import { getCustomerInvite, store } from '@zonofi/store';

export const VendorScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();

  const navigateToInvoiceScreen = (invoiceId: string) => {
    navigate(`${WEBROUTES.INVOICE_SCREEN}/${invoiceId}`);
  };
  const navigateToOutstandingPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };

  const custInviteData = getCustomerInvite(store.getState());

  return (
    <LinearBackgroundWrapper allowBack={custInviteData.inviteId === ""}>
      <ScrollView
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
        showsVerticalScrollIndicator={false}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard
          navigateToOutstandingPaymentScreen={() => {
            navigateToOutstandingPaymentScreen();
          }}
          canUpdatePayment={true}
        />
        <InvoiceListCard
          variant={InvoiceListVariants.invoice_details}
          navigateToListItem={(invoiceId) => navigateToInvoiceScreen(invoiceId)}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
