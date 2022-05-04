import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useEffect, useState } from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { colors } from '@zonofi/design-system';
import LinearGradient from 'react-native-linear-gradient';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ROUTES, usePubNubService } from '@zonofi/helpers';
import {
  AddBankAccountCard,
  PaymentSuccessCard,
  RedeemNowCard,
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
  const navigateToHomeScreen = () => {
    navigation.navigate(ROUTES.HOMESTACK, { screen: ROUTES.HOME_SCREEN });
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
        />

        <AddBankAccountCard
          cashBackReceived={rewards?.cashback}
          navigateToAddBankAccount={navigateToAddBankUPIScreen}
        />
        {rewards?.coins > 0 && (
          <RedeemNowCard
            navigateToHomeScreen={() => {
              navigateToHomeScreen();
            }}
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
