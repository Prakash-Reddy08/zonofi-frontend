import React from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import {
  CardVariant,
  InvoiceListCard,
  InvoiceListVariants,
  OutstandingPaymentCard,
} from '@zonofi/vendor-stack';
import { HomeHeader } from '@zonofi/home-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';
import { WEBROUTES } from '@zonofi/helpers';

export const HomeScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();

  const navigateToInvoiceScreen = (sellerId: string) => {
    navigate(`${WEBROUTES.VENDOR_SCREEN}/${sellerId}`);
  };
  const navigateToOutstandingPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };
  return (
    <LinearBackgroundWrapper headerShown={false}>
      <HomeHeader />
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
          navigateToListItem={() => void {}} 
          // onPagination={() => void {}} 
          />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
