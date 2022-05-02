import React, { useEffect, useState } from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { colors, LinearBackgroundWrapper } from '@zonofi/design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { usePubNubService, WEBROUTES } from '@zonofi/helpers';
import {
  AddBankAccountCard,
  DownloadCard,
  PaymentSuccessCard,
  TripCard,
} from '@zonofi/payment-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface PaymentSuccessScreenProps {}

export const PaymentSuccessScreen: React.FC<PaymentSuccessScreenProps> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();
  const order_id = searchParams.get('order_id');
  const navigate = useNavigate();

  const navigateToPaymentScreen = () => {
    navigate(WEBROUTES.PAYMENT_SCREEN);
  };
  const navigateToAddBankAccountScreen = () => {
    navigate(WEBROUTES.ADD_BANK_DETAILS_SCREEN);
  };

  const navigateToDownloadReceipt = (paymentId?: string | null) => {
    navigate(`${WEBROUTES.DOWNLOAD_RECEIPT}/${paymentId}`);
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
      style={{ alignItems: 'center', height: hp('100%'), width: width }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <PaymentSuccessCard
          paymentId={order_id}
          navigateToPaymentScreen={() => {
            navigateToPaymentScreen();
          }}
          cashBackReceived={rewards?.cashback}
          navigateToDownloadReceipt={(paymentId?: string | null) =>
            navigateToDownloadReceipt(paymentId)
          }
        />
        <AddBankAccountCard
          navigateToAddBankAccount={navigateToAddBankAccountScreen}
          cashBackReceived={rewards?.cashback}
        />
        {rewards?.coins > 0 && <DownloadCard coinsReceived={rewards?.coins} />}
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
