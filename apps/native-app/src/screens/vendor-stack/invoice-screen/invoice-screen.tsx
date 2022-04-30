import React from 'react';
import {
  ScrollView,
  useWindowDimensions,
  StyleSheet,
  View,
} from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import {
  CardVariant,
  OutstandingPaymentCard,
  InvoiceCard,
  OutstandingBottomSheet,
} from '@zonofi/vendor-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import { ROUTES } from '@zonofi/helpers';
import { PayNowButton } from '@zonofi/payment-stack';

export const InvoiceScreen: React.FC<VendorStackNavProps<'InvoiceScreen'>> = ({
  navigation,
  route,
}) => {
  const { width } = useWindowDimensions();

  const navigateToPaymentScreen = () => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.VENDOR_PAYMENT_SCREEN,
    });
  };

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <InvoiceCard invoiceId={route.params.invoiceId} />
        <OutstandingBottomSheet
          navigateToOutstandingPaymentScreen={navigateToPaymentScreen}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
    height: hp(95),
  },
  buttonStyle: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: hp('2%'),
    marginTop: hp('18%'),
    width: wp('90%'),
    alignSelf: 'center',
  },
});
