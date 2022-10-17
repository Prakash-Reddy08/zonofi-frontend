import React, { useEffect, useState } from 'react';
import {
  Button,
  ButtonVariants,
  colors,
} from '@zonofi/zono-money-design-system';
import { ErrorVariants, Strings } from '@zonofi/zono-money-helpers';
import { View, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  getCustomerInvite,
  getPaymentState,
  PaymentDetails,
  Toast,
  store,
  useCreatePaymentWithOutTokenMutation,
  getPaymentDetails,
  showToast,
} from '@zonofi/zono-money-store';

import { ShimmerPlaceHolder } from '@zonofi/zono-money-design-system';
import { useDispatch, useSelector } from 'react-redux';
export interface PayNowButtonProps {
  amountToPay?: number;
  sellerName?: string;
  triggerNavigation: () => void;
}
export const PayNowButton: React.FC<PayNowButtonProps> = ({
  triggerNavigation,
}) => {
  const [createPayment, createPaymentResponse] =
    useCreatePaymentWithOutTokenMutation();
  const customerInvite = getCustomerInvite(store.getState());
  const paymentData = useSelector((state) =>
    getPaymentDetails(store.getState())
  );

  const dispatch = useDispatch();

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
            generateQr: false,
            paymentProvider: '',
          },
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
    dispatch(
      showToast({
        message: errorMsg,
        type: errorType,
        canDisplay: true,
        responseStatus: responseStatus,
      })
    );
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
      <Button
        variant={ButtonVariants.gradient_filled_action}
        text={Strings.PAY_NOW.toLocaleUpperCase()}
        disabled={!paymentData.canPay}
        onPress={triggerNavigation}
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
        fontSize={18}
      />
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
