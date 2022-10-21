import { Button } from '@zonofi/seller-design-system';
import {
  addQRImage,
  showToast,
  updatePaymentRequestId,
  useCreatePaymentWithOutTokenMutation,
} from '@zonofi/seller-rtk-store';
import { Strings } from '@zonofi/seller-utilities';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import {
  areNil,
  ErrorVariants,
  PaymentProvider,
} from '@zonofi/zono-money-helpers';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface RecordPaymentButtonProps {
  amount: number;
  navigate: (id: string) => void;
}

export const RecordPaymentButton: React.FC<RecordPaymentButtonProps> = ({
  amount,
  navigate,
}) => {
  const [createPaymentWithoutToken, createPaymentWithoutTokenResponse] =
    useCreatePaymentWithOutTokenMutation();
  const dispatch = useDispatch();

  const onCollectPayment = () => {
    createPaymentWithoutToken({
      CreatePaymentRequest: {
        inviteId: '01774a51-27ac-4f0a-b23c-8183166e4d96',
        sellerWorkspaceId: '70fd720e-d151-4cd2-ae4d-021dad4c55bc',
        amountPaid: amount,
        currencyCode: 'INR',
        generateQr: true,
        paymentProvider: PaymentProvider.CFAUTOCOLLECT,
      },
    });
  };

  useEffect(() => {
    if (
      createPaymentWithoutTokenResponse.isSuccess &&
      !areNil([
        createPaymentWithoutTokenResponse.data,
        createPaymentWithoutTokenResponse.data?.qrImage,
        createPaymentWithoutTokenResponse.data.paymentRequestId,
      ])
    ) {
      if (createPaymentWithoutTokenResponse.data.qrImage) {
        dispatch(addQRImage(createPaymentWithoutTokenResponse.data.qrImage));
        dispatch(
          updatePaymentRequestId(
            createPaymentWithoutTokenResponse.data.paymentRequestId
          )
        );
        navigate(createPaymentWithoutTokenResponse.data.paymentRequestId);
      }
    } else if (createPaymentWithoutTokenResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: createPaymentWithoutTokenResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createPaymentWithoutTokenResponse]);

  return (
    <View style={styles.buttonContainer}>
      <Button
        variant={'gradient'}
        text={Strings.RECORD_PAYMENT}
        onPress={onCollectPayment}
        isLoading={createPaymentWithoutTokenResponse?.isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: { paddingVertical: hvp(10) },
});

export default RecordPaymentButton;
