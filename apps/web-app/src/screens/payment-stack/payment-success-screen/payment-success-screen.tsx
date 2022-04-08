import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { colors, LinearBackgroundWrapper } from '@zonofi/design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { WEBROUTES } from '@zonofi/helpers';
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
  const navigateToAddBankAccountScreen = (selectedOption: string) => {
    navigate(
      `${WEBROUTES.ADD_BANK_DETAILS_SCREEN}?selectedOption=${selectedOption}`
    );
  };
  const goBack = () => navigate(-1);

  return (
    // <LinearBackgroundWrapper allowBack={false}>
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
        />
        <AddBankAccountCard
          navigateToAddBankAccount={navigateToAddBankAccountScreen}
        />
        <DownloadCard />
        <TripCard />
      </ScrollView>
      </LinearGradient>

    // </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
    marginBottom: hp('12%'),
  },
});
