import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ROUTES } from '@zonofi/helpers';
import {
  VendorInfoCard,
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
} from '@zonofi/vendor-stack';

export const VendorHomeScreen: React.FC<
  VendorStackNavProps<'VendorHomeScreen'>
> = ({ navigation }) => {
  const { width } = useWindowDimensions();

  const navigateToInvoiceScreen = (invoiceId: string) => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.INVOICE_SCREEN,
      params: {
        invoiceId: invoiceId,
      },
    });
  };
  const navigateToOutstandingPaymentScreen = () => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.VENDOR_PAYMENT_SCREEN,
    });
  };

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard
          navigateToOutstandingPaymentScreen={
            navigateToOutstandingPaymentScreen
          }
          fromHomeScreen={true}
        />
        <InvoiceListCard
          variant={InvoiceListVariants.invoice_details}
          triggerNavigation={navigateToInvoiceScreen}
        />
        <View style={{ height: hp(10) }} />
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
