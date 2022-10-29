import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  ClearedInvoicesCard,
  QrPayment,
} from '@zonofi/field-collection-payment-stack';
import {
  FIELD_COLLECTION_ROUTES,
  PaymentRequestStatusEnum,
  Strings,
  useAppSelector,
  usePaymentVerificationStatus,
} from '@zonofi/zono-money-helpers';
import {
  colors,
  GradientView,
  Button,
} from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { getPaymentRequestId } from '@zonofi/zono-money-store';

export const QRPaymentScreen: React.FC<
  PaymentStackNavProps<'QRPaymentScreen'>
> = ({ route, navigation }) => {

  const paymentRequestId = useAppSelector(getPaymentRequestId);
  const navigate = (status: string) => {
    switch (status) {
      case PaymentRequestStatusEnum.SUCCESS:
        //@ts-ignore
        navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENT_SUCCESS_SCREEN, {
          paymentID: paymentRequestId,
        });
      default:
        break;
    }
  };
  const { paymentResponse, getPaymentRequest } = usePaymentVerificationStatus(
    navigate,
    paymentRequestId
  );
  const FIVE_SECONDS = 5000;

  React.useEffect(() => {
    console.log(paymentResponse?.data, 'paymentResponse?.data?.status')
    const timer = setInterval(() => {
      if (paymentResponse?.data?.status !== PaymentRequestStatusEnum.SUCCESS) {
        getPaymentRequest();
      }
      if (paymentResponse?.data?.status === PaymentRequestStatusEnum.SUCCESS) {
        navigate(PaymentRequestStatusEnum.SUCCESS);
      }
    }, FIVE_SECONDS);

    return () => clearInterval(timer);
  }, [paymentResponse]);

  return (
    <GradientView
      style={[styles.container, { paddingHorizontal: 0, paddingVertical: 0 }]}
    >
      <ScrollView>
        <ClearedInvoicesCard
          containerStyle={styles.marginW3}
        />
        <QrPayment />
      </ScrollView>
      <View style={styles.buttonContainer}>
        <Button
          text={Strings.COLLECT_CASH_CHEQUE}
          onPress={() => {
            //@ts-ignore
            navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
              screen: FIELD_COLLECTION_ROUTES.MANUAL_PAYMENT_SCREEN,
              params: { paymentRequestId: paymentRequestId },
            });
          }}
          variant={'gradient'}
        />
      </View>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  marginW3: {
    margin: wp(3),
  },
  buttonContainer: {
    backgroundColor: colors.darkTintedGrey.color,
    paddingVertical: hp(1),
    paddingHorizontal: wp(5),
    justifyContent: 'space-between',
  },
});
