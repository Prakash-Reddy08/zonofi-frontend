import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { colors } from '@zonofi/design-system';
import LinearGradient from 'react-native-linear-gradient';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ROUTES } from '@zonofi/helpers';
import {
  AddBankAccountCard,
  DownloadCard,
  PaymentSuccessCard,
  TripCard,
} from '@zonofi/payment-stack';

export const PaymentSuccessScreen: React.FC<
  VendorStackNavProps<'PaymentSuccessScreen'>
> = ({ navigation, route }) => {
  const { width } = useWindowDimensions();
  const navigateToAddBankUPIScreen = () => {
    navigation.navigate(ROUTES.BANKLINKAGESTACK, {
      screen: ROUTES.ADD_BANK_DETAILS_SCREEN,
    });
  };

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp('100%'), width: width }}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <PaymentSuccessCard paymentId={route.params.orderId} />
        <AddBankAccountCard
          navigateToAddBankAccount={navigateToAddBankUPIScreen}
        />
        <DownloadCard />
        <TripCard />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
    marginBottom: hp('12%'),
  },
});
