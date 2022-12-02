import {
  PaymentStackNavProps,
  RecordPaymentStackNavProps,
} from '../../../navigation';
import React, { useEffect } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors, GradientView, Button } from '@zonofi/seller-design-system';
import { CustomerInfoCard } from '@zonofi/seller-payment-stack';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { Share } from 'react-native';
import { getPaymentRequestId, getQRCodeBase64 } from '@zonofi/seller-rtk-store';
import {
  useAppSelector,
  usePaymentVerificationStatus,
} from '@zonofi/seller-utilities';
import { PaymentRequestStatusEnum } from '@zonofi/shared';
import { QrCode } from '@zonofi/seller-payment-stack';
export const QrCodeScreen: React.FC<
  RecordPaymentStackNavProps<'QrCodeScreen'>
> = ({ navigation }) => {
  const shareMessage = (message: string) => {
    try {
      Share.share({
        message: message,
      });
    } catch (error) {
      alert(error);
    }
  };
  const hardwareBackPress = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN,
    });
    return true;
  };
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, []);
  const qrCode = useAppSelector(getQRCodeBase64);
  const paymentRequestId = useAppSelector(getPaymentRequestId);

  const navigate = (status: string) => {
    switch (status) {
      case PaymentRequestStatusEnum.SUCCESS:
        //@ts-ignore
        navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN, {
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
    <GradientView>
      <CustomerInfoCard />
      <QrCode qrImage={qrCode} />
      {/* <View style={styles.buttonContainer}>
        <Button variant={'gradient'} text={Strings.DONE} onPress={() => {}} />
        <Button
          variant={'plain'}
          text={Strings.SHARE_PAYMENT}
          onPress={() => {
            shareMessage('');
          }}
          style={styles.plainContainer}
        />
      </View> */}
    </GradientView>
  );
};

const styles = StyleSheet.create({
  plainContainer: {
    paddingVertical: hp(2.2),
    borderRadius: 4,
    backgroundColor: colors.arsenic.teritiary,
    marginTop: hp(1.5),
  },
  buttonContainer: {
    marginTop: hp(4),
    justifyContent: 'space-between',
    marginBottom: hp(1),
  },
});
