import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useEffect, useState } from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { colors } from '@zonofi/design-system';
import LinearGradient from 'react-native-linear-gradient';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RewardEntity, ROUTES, usePubNubService } from '@zonofi/helpers';
import {
  CashBackCard,
  PaymentSuccessCard,
  RedeemNowCard,
  TripCard,
  VacationCard,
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
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.VENDOR_HOME_SCREEN,
    });
  };
  const navigateToAddBankAccountScreen = () => {
    navigation.navigate(ROUTES.BANKLINKAGESTACK, {
      screen: ROUTES.ADD_BANK_DETAILS_SCREEN,
    });
  };

  const navigateToDownloadReceipt = (paymentId?: string | null) => {
    navigation.navigate(ROUTES.DOWNLOAD_RECEIPT_SCREEN, {
      screen: ROUTES.DOWNLOAD_RECEIPT_SCREEN,
      params: {
        paymentId: paymentId,
      },
    });
  };

  const [pubNubResponse] = usePubNubService();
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
          navigateToPaymentScreen={navigateToPaymentScreen}
          navigateToVendorScreen={navigateToVendorScreen}
          navigateToDownloadReceipt={(paymentId) =>
            navigateToDownloadReceipt(paymentId)
          }
        />

        <CashBackCard
          cashBackReceived={rewards?.cashback}
          navigateToAddBankAccount={navigateToAddBankAccountScreen}
        />
        {rewards?.coins > 0 && (
          <RedeemNowCard
            triggerNavigation={navigateToHomeScreen}
            coinsReceived={rewards?.coins}
          />
        )}
        {/* <VacationCard /> */}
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
