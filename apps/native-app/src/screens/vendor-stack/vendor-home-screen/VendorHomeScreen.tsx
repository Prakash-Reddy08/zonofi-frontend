import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ROUTES, Strings } from '@zonofi/zono-money-helpers';
import {
  VendorInfoCard,
  OutstandingPaymentCard,
  InvoiceListCard,
  InvoiceListVariants,
  VendorAnimatedHeader,
} from '@zonofi/zono-money-vendor-stack';
import { Animated } from 'react-native';

export const VendorHomeScreen: React.FC<
  VendorStackNavProps<'VendorHomeScreen'>
> = ({ navigation }) => {
  const { width } = useWindowDimensions();
  const [selectedTab, setSelectedTab] = React.useState(Strings.PAID);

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

  const scrollPosition = React.useRef(new Animated.Value(0)).current;

  return (
    <LinearBackgroundWrapper>
      <VendorAnimatedHeader
        scrollPosition={scrollPosition}
        selectedTab={selectedTab}
      />
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollPosition } } }],
          { useNativeDriver: false }
        )}
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <VendorInfoCard />
        <OutstandingPaymentCard
          navigateToOutstandingPaymentScreen={
            navigateToOutstandingPaymentScreen
          }
        />
        <InvoiceListCard
          variant={InvoiceListVariants.invoice_details}
          triggerNavigation={navigateToInvoiceScreen}
          getSelectedTabValue={(tab) => {
            setSelectedTab(
              `${tab.charAt(0).toUpperCase()}${tab.slice(1)} Invoices`
            );
          }}
        />
        <View style={{ height: hp(10) }} />
      </Animated.ScrollView>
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
