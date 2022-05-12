import React from 'react';
import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import {
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
  CardVariant,
  AddVendorButton,
} from '@zonofi/vendor-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { ROUTES } from '@zonofi/helpers';
import { PromoCard } from '@zonofi/home-stack';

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
        <OutstandingPaymentCard
          variant={CardVariant.without_button}
          fromHomeScreen={true}
        />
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
