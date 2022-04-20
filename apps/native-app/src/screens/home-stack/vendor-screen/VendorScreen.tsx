import React from 'react';
import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import {
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
  CardVariant,
  AddVendorButton,
  VendorInfoCard,
} from '@zonofi/vendor-stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { ROUTES } from '@zonofi/helpers';

export const VendorScreen: React.FC<HomeStackNavProps<'VendorScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();
  const navigateToInvoiceScreen = (invoiceId: string) => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.INVOICE_SCREEN, params: {
        invoiceId: invoiceId
      }
    });
  };
  const navigateToOutstandingPaymentScreen = () => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.VENDOR_PAYMENT_SCREEN
    });
  };

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard
         navigateToOutstandingPaymentScreen={navigateToOutstandingPaymentScreen}
         canUpdatePayment={true} />
        <InvoiceListCard 
        variant={InvoiceListVariants.invoice_details}
         triggerNavigation={navigateToInvoiceScreen} />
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
