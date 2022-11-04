import { Button, colors, fontConfig } from '@zonofi/seller-design-system';
import {
  addQRImage,
  getCustomerInvoiceItemData,
  showToast,
  updateAmountToPay,
  updatePaymentMode,
  updatePaymentRequestId,
  updateSelectedInvoiceItems,
  useCreatePaymentWithOutTokenMutation,
  PaymentMode,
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
import { useAppSelector } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface GenerateQrButtonProps {
  amount: number;
  docNumber: string;
  invoiceDate: string;
  navigate: (id: string) => void;
}

export const GenerateQrButton: React.FC<GenerateQrButtonProps> = ({
  amount,
  navigate,
  docNumber,
  invoiceDate,
}) => {
  const [createPaymentWithoutToken, createPaymentWithoutTokenResponse] =
    useCreatePaymentWithOutTokenMutation();
  const dispatch = useDispatch();
  const customerDetails = useAppSelector(getCustomerInvoiceItemData);

  const onCollectPayment = () => {
    dispatch(updateAmountToPay(amount));
    dispatch(
      updateSelectedInvoiceItems([
        {
          invoiceAmount: amount,
          docNumber: docNumber,
          invoiceDate: invoiceDate,
        },
      ])
    );
    createPaymentWithoutToken({
      CreatePaymentRequest: {
        inviteId: customerDetails?.inviteId,
        sellerWorkspaceId: customerDetails?.sellerWorkspaceId,
        amountPaid: amount,
        currencyCode: 'INR',
        generateQr: true,
        paymentProvider: PaymentProvider.CFAUTOCOLLECT,
        docNumberToClear : [docNumber]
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
      if (createPaymentWithoutTokenResponse?.data?.qrImage) {
        dispatch(addQRImage(createPaymentWithoutTokenResponse.data.qrImage));
        dispatch(
          updatePaymentRequestId(
            createPaymentWithoutTokenResponse.data.paymentRequestId
          )
        );
        dispatch(updatePaymentMode(PaymentMode.ONLINE));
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
    <Button
      variant="plain"
      text={Strings.QR_CODE}
      outerStyle={styles.width35}
      style={styles.buttonContainer}
      textStyle={styles.buttonText}
      onPress={onCollectPayment}
      isLoading={createPaymentWithoutTokenResponse.isLoading}
    />
  );
};

const styles = StyleSheet.create({
  width35: {
    width: wp(35),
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
