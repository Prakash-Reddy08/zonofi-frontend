import React, { useState } from 'react';
import {
  ScrollView,
  useWindowDimensions,
  StyleSheet,
  View,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

import { colors } from '@zonofi/design-system';
import {
  BackButton,
  Header,
  LinearBackgroundWrapper,
} from '@zonofi/design-system';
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
  const navigate = useNavigate();
  const customerInviteData = getCustomerInvite(store.getState());

  const navigateToInvoiceScreen = (invoiceId: string) => {
    navigate(`${WEBROUTES.INVOICE_SCREEN}/${invoiceId}`);
  };
  const navigateToOutstandingPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };
  const [isScrolled, setIsScrolled] = useState(false);

  function handleInfinityScroll(
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) {
    const mHeight = event.nativeEvent.layoutMeasurement.height;
    const cSize = event.nativeEvent.contentSize.height;
    const Y = event.nativeEvent.contentOffset.y;
    if (Math.ceil(mHeight + Y) >= cSize) return true;
    return false;
  }

  const custInviteData = getCustomerInvite(store.getState());

  return (
    <LinearBackgroundWrapper allowBack={custInviteData.inviteId === ""}>
      <View style={{ height: hp(90) }}>
        <ScrollView
          contentContainerStyle={{ alignItems: 'center' }}
          scrollEventThrottle={16}
          onScroll={(event) => {
            setIsScrolled(handleInfinityScroll(event));
          }}
          showsVerticalScrollIndicator ={false}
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
            isScrolled={isScrolled}
            navigateToListItem={(invoiceId) =>
              navigateToInvoiceScreen(invoiceId)
            }
          />
        </ScrollView>
      </View>
      {/* <ScrollView
        contentContainerStyle={{ height: hp(100), alignItems: 'center' }}
        showsVerticalScrollIndicator={false}
      >
        <VendorInfoCard 
        sellerWorkspaceId={customerInviteData.seller?.workspaceId}
        />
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
      </ScrollView> */}
    </LinearBackgroundWrapper>
  );
};
