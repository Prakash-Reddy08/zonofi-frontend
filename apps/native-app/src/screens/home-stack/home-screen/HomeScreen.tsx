import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { getRefreshToken, getToken, getUserData, store } from '@zonofi/store';
import { useDispatch } from 'react-redux';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import {
  OutstandingPaymentCard,
  CardVariant,
  InvoiceListCard,
  InvoiceListVariants,
} from '@zonofi/vendor-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ROUTES } from '@zonofi/helpers';

export const HomeScreen: React.FC<HomeStackNavProps<'HomeScreen'>> = ({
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
        <OutstandingPaymentCard
          variant={CardVariant.without_button_homescreen}
        />
        <InvoiceListCard
          variant={InvoiceListVariants.by_seller}
          triggerNavigation={() => {
            navigateToVendorScreen();
          }}
        />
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
    height: hp('100%'),
  },
});
