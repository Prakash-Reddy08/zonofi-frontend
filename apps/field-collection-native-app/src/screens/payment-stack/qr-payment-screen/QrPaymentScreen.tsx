import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import {
  ButtonStack,
  ClearedInvoicesCard,
  QrPayment,
} from '@zonofi/field-collection-payment-stack';
import {
  FIELD_COLLECTION_ROUTES,
  PaymentRequestStatusEnum,
  Strings,
  usePaymentVerificationStatus,
} from '@zonofi/helpers';
import { GradientView } from '@zonofi/field-collection-design-system';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

export const QRPaymentScreen: React.FC<
  PaymentStackNavProps<'QRPaymentScreen'>
> = ({ route, navigation }) => {
  const paymentRequestId = route?.params?.paymentRequestId;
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

  React.useEffect(() => {
    if (paymentResponse.isSuccess) {
      getPaymentRequest();
    }
  }, [paymentResponse]);

  return (
    <GradientView
      style={[styles.container, { paddingHorizontal: 0, paddingVertical: 0 }]}
    >
      <ScrollView>
        <ClearedInvoicesCard containerStyle={styles.marginW3} />
        <QrPayment />
        <ButtonStack
          primaryText={Strings.COMPLETED}
          onPressPrimary={() => getPaymentRequest()}
          secondaryText={Strings.COLLECT_CASH_CHEQUE}
          onPressSecondary={() => {
            //@ts-ignore
            navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
              screen: FIELD_COLLECTION_ROUTES.MANUAL_PAYMENT_SCREEN,
              params: { paymentRequestId: paymentRequestId },
            });
          }}
        />
      </ScrollView>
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
});
