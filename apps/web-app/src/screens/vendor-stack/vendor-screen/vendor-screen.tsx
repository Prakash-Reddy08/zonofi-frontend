import React, { useState } from 'react';
import {
  ScrollView,
  View,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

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
import { UserDetailsHeader } from '@zonofi/home-stack';

export const VendorScreen: React.FC = () => {
  const navigate = useNavigate();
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
    <LinearBackgroundWrapper
      headerShown={false}
      allowBack={custInviteData.inviteId === ''}
    >
      <UserDetailsHeader />
      <View style={{ height: hp(90) }}>
        <ScrollView
          contentContainerStyle={{ alignItems: 'center' }}
          scrollEventThrottle={16}
          onScroll={(event) => {
            setIsScrolled(handleInfinityScroll(event));
          }}
          showsVerticalScrollIndicator={false}
        >
          <VendorInfoCard />
          <OutstandingPaymentCard
            navigateToOutstandingPaymentScreen={() => {
              navigateToOutstandingPaymentScreen();
            }}
          />
          <InvoiceListCard
            variant={InvoiceListVariants.invoice_details}
            isScrolled={isScrolled}
            triggerNavigation={(invoiceId) =>
              navigateToInvoiceScreen(invoiceId)
            }
          />
          <View style={{ height: hp(10) }} />
        </ScrollView>
      </View>
    </LinearBackgroundWrapper>
  );
};
