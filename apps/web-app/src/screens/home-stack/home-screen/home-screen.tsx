import React from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import {
  CardVariant,
  InvoiceListCard,
  InvoiceListVariants,
  OutstandingPaymentCard,
} from '@zonofi/zono-money-vendor-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import { PromoCard, UserDetailsHeader } from '@zonofi/zono-money-home-stack';

export const HomeScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();

  const navigateToVendorScreen = () => {
    navigate(`${WEBROUTES.VENDOR_SCREEN}`);
  };
  const navigateToOutstandingPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };
  return (
    <LinearBackgroundWrapper headerShown={false}>
      <UserDetailsHeader />
      <ScrollView
        contentContainerStyle={{ height: hp(87), alignItems: 'center' }}
      >
        <OutstandingPaymentCard
          variant={CardVariant.without_button}
          navigateToOutstandingPaymentScreen={() => {
            navigateToOutstandingPaymentScreen();
          }}
        />
        <InvoiceListCard
          variant={InvoiceListVariants.by_seller}
          triggerNavigation={() => navigateToVendorScreen()}
        />
        <PromoCard />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
