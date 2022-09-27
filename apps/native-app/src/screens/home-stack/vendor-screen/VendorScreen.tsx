import React from 'react';
import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import {
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
  CardVariant,
  AddVendorButton,
} from '@zonofi/zono-money-vendor-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { ROUTES } from '@zonofi/zono-money-helpers';
import { PromoCard } from '@zonofi/zono-money-home-stack';

export const VendorScreen: React.FC<HomeStackNavProps<'VendorScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();

  const navigateToVendorScreen = () => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.VENDOR_SCREEN,
    });
  };

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <AddVendorButton />
        <OutstandingPaymentCard variant={CardVariant.without_button} />
        <InvoiceListCard
          variant={InvoiceListVariants.by_seller}
          triggerNavigation={() => {
            navigateToVendorScreen();
          }}
        />
        <PromoCard />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  scrollContainer: {
    alignItems: 'center',
    minHeight: hp('100%'),
  },
});
