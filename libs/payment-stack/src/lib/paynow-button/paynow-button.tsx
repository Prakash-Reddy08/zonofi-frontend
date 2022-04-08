import React, { useEffect, useState } from 'react';
import { Button, ButtonVariants, colors } from '@zonofi/design-system';
import { ErrorVariants, Strings } from '@zonofi/helpers';
import { StyleProp, TextStyle, View, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  getCustomerInvite,
  getPaymentState,
  PaymentDetails,
  store,
  useCreatePaymentWithOutTokenMutation,
} from '@zonofi/store';

import { ShimmerPlaceHolder } from '@zonofi/design-system';
export interface PayNowButtonProps {
  textStyle?: StyleProp<TextStyle>;
  amountToPay?: number;
  sellerName?: string;
  navigateToPaymentScreen?: () => void;
  setErrorMsg?: (msg: string) => void;
  setErrorType?: (type: ErrorVariants) => void;
  setOpenToast?: (canDisplay: boolean) => void;
  setResponseStatus?: (status: string) => void;
}
export const PayNowButton: React.FC<PayNowButtonProps> = ({
  textStyle,
  navigateToPaymentScreen,
  setErrorMsg,
  setErrorType,
  setOpenToast,
  setResponseStatus,
}) => {
  const [createPayment, createPaymentResponse] =
    useCreatePaymentWithOutTokenMutation();
  const customerInvite = getCustomerInvite(store.getState());
  const [paymentData, SetPaymentData] = useState<PaymentDetails>();
  const [canViewPayNow, setCanViewPayNow] = useState(false);

  //TODO: should use selector
  useEffect(() => {
    setTimeout(() => {
      SetPaymentData(getPaymentState(store.getState())?.paymentDetails);
      setCanViewPayNow(true);
    }, 1000);
  }, []);

  const InitiatePayment = () => {
    const data = getPaymentState(store.getState())?.paymentDetails;
    if (customerInvite?.seller?.workspaceId) {
      if (data?.amountToPay && data?.amountToPay > 0) {
        createPayment({
          CreatePaymentRequest: {
            sellerWorkspaceId: customerInvite?.seller?.workspaceId,
            inviteId: customerInvite?.inviteId,
            amountPaid: data?.amountToPay,
            currencyCode: 'INR',
          },
          env: 'QA',
        });
      } else {
        InitializeToast(
          Strings.PAYMENT_WARNING,
          ErrorVariants.WARNING,
          Strings.WARNING_TEXT
        );
      }
    }
  };
  const InitializeToast = (
    errorMsg: string,
    errorType: ErrorVariants,
    responseStatus: string
  ) => {
    setErrorMsg && setErrorMsg(errorMsg);
    setErrorType && setErrorType(errorType);
    setOpenToast && setOpenToast(true);
    setResponseStatus && setResponseStatus(responseStatus);
  };
  useEffect(() => {
    if (createPaymentResponse?.isSuccess && createPaymentResponse?.data) {
      window.location.href = createPaymentResponse.data.paymentLink;
    } else if (createPaymentResponse.isError) {
      InitializeToast(
        // @ts-ignore
        createPaymentResponse?.error?.data?.message,
        ErrorVariants.DANGER,
        // @ts-ignore
        createPaymentResponse?.error?.data?.responseStatus
      );
    }
  }, [createPaymentResponse]);
  return (
    <View>
      <ShimmerPlaceHolder
        visible={canViewPayNow}
        shimmerStyle={styles.buttonShimmerStyle}
      >
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={Strings.PAY_NOW.toLocaleUpperCase()}
          onPress={() =>
            navigateToPaymentScreen
              ? paymentData?.canPay
                ? navigateToPaymentScreen()
                : undefined
              : InitiatePayment()
          }
          textStyle={textStyle}
          gradientColors={
            paymentData?.canPay
              ? [
                  colors.teritiaryButtonBackgroundColor.firstcolor,
                  colors.teritiaryButtonBackgroundColor.secondcolor,
                ]
              : [
                  colors.blackLinearGradient.firstcolor,
                  colors.blackLinearGradient.secondcolor,
                ]
          }
        />
      </ShimmerPlaceHolder>
    </View>
  );
};
const styles = StyleSheet.create({
  buttonShimmerStyle: {
    borderRadius: 10,
    height: hp('7%'),
    alignSelf: 'center',
    width: wp('90%'),
  },
});
