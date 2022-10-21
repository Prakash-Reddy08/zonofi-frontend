import { Button, colors, fontConfig } from '@zonofi/seller-design-system';
import {
  addQRImage,
  showToast,
  updatePaymentRequestId,
  useCreatePaymentWithOutTokenMutation,
} from '@zonofi/seller-rtk-store';
import {
  areNil,
  ErrorVariants,
  PaymentProvider,
  Strings,
} from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface GenerateQrButtonProps {
  amount: number;
  navigate: (id: string) => void;
}

export const GenerateQrButton: React.FC<GenerateQrButtonProps> = ({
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

  React.useEffect(() => {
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
    console.warn(createPaymentWithoutTokenResponse);
  }, [createPaymentWithoutTokenResponse]);

  return (
    <Button
      variant="plain"
      text={Strings.QR_CODE}
      outerStyle={styles.width42}
      style={styles.buttonContainer}
      textStyle={styles.buttonText}
      onPress={onCollectPayment}
      isLoading={createPaymentWithoutTokenResponse.isLoading}
    />
  );
};

const styles = StyleSheet.create({
  width42: {
    width: wp(42),
  },
  buttonContainer: {
    backgroundColor: colors.arsenic.teritiary,
    paddingVertical: hp(1.5),
    borderRadius: 4,
  },
  buttonText: {
    ...fontConfig.default.medium,
    color: colors.mayaBlue.color,
    fontSize: 12,
    textAlign: 'center',
  },
});

export default GenerateQrButton;
