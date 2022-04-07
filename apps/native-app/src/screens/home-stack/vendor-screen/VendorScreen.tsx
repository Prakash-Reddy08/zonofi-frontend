import React from 'react';
import {
  HomeStackNavProps, VendorStackNavProps,
} from '../../../navigation/stack-param-list';

import {
  ScrollView,
  useWindowDimensions,
  StyleSheet,
  View,
} from 'react-native';
import {
  VendorInfoCard,
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
} from '@zonofi/vendor-stack';
import {
  heightPercentageToDP as hp
} from 'react-native-responsive-screen';
import { LinearBackgroundWrapper, ToastComponent } from '@zonofi/design-system';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ErrorVariants, ROUTES } from '@zonofi/helpers';


export const VendorScreen: React.FC<VendorStackNavProps<'VendorHomeScreen'>> = ({
  navigation,
}) => {
  const { width } = useWindowDimensions();
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
  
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
    <LinearBackgroundWrapper >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard
         navigateToOutstandingPaymentScreen={navigateToOutstandingPaymentScreen} />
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
  }
});
