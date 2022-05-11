import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useEffect, useState } from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { Button, ButtonVariants, colors } from '@zonofi/design-system';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { ROUTES, Strings, usePubNubService } from '@zonofi/helpers';
import {
  AddBankAccountCard,
  CashBackCard,
  PaymentSuccessCard,
  RedeemNowCard,
  TripCard,
} from '@zonofi/payment-stack';

export const PaymentSuccessScreen: React.FC<VendorStackNavProps<
  'PaymentSuccessScreen'
>> = ({ navigation, route }) => {
  const { width } = useWindowDimensions();
  const navigateToAddBankUPIScreen = () => {
    navigation.navigate(ROUTES.BANKLINKAGESTACK, {
      screen: ROUTES.ADD_BANK_DETAILS_SCREEN,
    });
  };
  const navigateToHomeScreen = () => {
    navigation.navigate(ROUTES.HOMESTACK, { screen: ROUTES.HOME_SCREEN });
  };
  const navigateToPaymentScreen = () => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.VENDOR_PAYMENT_SCREEN,
    });
  };
  const navigateToVendorScreen = () => {
    navigation.navigate(ROUTES.VENDORSTACK, { screen: ROUTES.VENDOR_SCREEN });
  };
  const navigateToAddBankAccountScreen = () => {
    navigation.navigate(ROUTES.BANKLINKAGESTACK, {
      screen: ROUTES.ADD_BANK_DETAILS_SCREEN,
    });
  };
  enum RewardEntity {
    COINS = 'COINS',
    CASHBACK = 'CASHBACK',
  }
  const pubNubResponse = usePubNubService();
  const [rewards, setRewards] = useState({ coins: 0, cashback: 0 });

  useEffect(() => {
    if (pubNubResponse && pubNubResponse.data) {
      console.error(pubNubResponse.entity);
      if (pubNubResponse.entity === RewardEntity.COINS)
        setRewards((rewards) => ({
          ...rewards,
          coins: pubNubResponse.data.amount,
        }));
      else
        setRewards((rewards) => ({
          ...rewards,
          cashback: pubNubResponse.data.amount,
        }));
    }
  }, [pubNubResponse]);

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp('90%'), width: width }}
    >
      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <PaymentSuccessCard
          paymentId={route.params.orderId}
          cashBackReceived={rewards?.cashback}
          navigateToPaymentScreen={navigateToPaymentScreen}
          navigateToVendorScreen={navigateToVendorScreen}
        />

        <CashBackCard
          cashBackReceived={rewards?.cashback}
          navigateToAddBankAccount={navigateToAddBankAccountScreen}
        />

        <Button
          text={Strings.EXPLORE_OFFERS}
          variant={ButtonVariants.gradient_filled_action}
          gradientColors={[
            colors.teritiaryButtonBackgroundColor.firstcolor,
            colors.teritiaryButtonBackgroundColor.secondcolor,
          ]}
          onPress={navigateToHomeScreen}
          style={{
            width: wp('85%'),
            alignItems: 'center',
            alignContent: 'center',
            marginTop: hp(0.6),
          }}
        />
        {rewards?.coins > 0 && (
          <RedeemNowCard
            navigateToHomeScreen={navigateToHomeScreen}
            coinsReceived={rewards?.coins}
          />
        )}
        <TripCard />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
    marginBottom: hp(20),
  },
});
