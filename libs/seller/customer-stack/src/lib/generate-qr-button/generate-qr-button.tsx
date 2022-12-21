import {
  Button,
  colors,
  fontConfig,
  Z_SVGS,
} from '@zonofi/seller-design-system';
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
import { StyleSheet, View } from 'react-native';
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
  const [createPaymentWithoutToken] = useCreatePaymentWithOutTokenMutation();
  const dispatch = useDispatch();
  const customerDetails = useAppSelector(getCustomerInvoiceItemData);
  const onCollectPayment = async () => {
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
    const createPaymentWithoutTokenResponse: any =
      await createPaymentWithoutToken({
        CreatePaymentRequest: {
          inviteId: customerDetails?.inviteId,
          sellerWorkspaceId: customerDetails?.sellerWorkspaceId,
          amountPaid: amount,
          currencyCode: 'INR',
          generateQr: true,
          paymentProvider: PaymentProvider.CFAUTOCOLLECT,
        },
      }).then((val) => {
        return val;
      });

    if (
      createPaymentWithoutTokenResponse &&
      createPaymentWithoutTokenResponse?.data?.qrImage &&
      createPaymentWithoutTokenResponse?.data?.paymentRequestId
    ) {
      dispatch(addQRImage(createPaymentWithoutTokenResponse?.data?.qrImage));
      dispatch(
        updatePaymentRequestId(
          createPaymentWithoutTokenResponse?.data?.paymentRequestId
        )
      );
      dispatch(updatePaymentMode(PaymentMode.ONLINE));
      navigate(createPaymentWithoutTokenResponse?.data?.paymentRequestId);
    } else {
      dispatch(
        showToast({
          canDisplay: true,
          message:
            createPaymentWithoutTokenResponse?.error?.data?.message ||
            'Something went wrong',
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
    }
  };

  return (
    <Button
      variant="plain"
      Icon={
        <View style={{ paddingTop: 5, paddingRight: 5 }}>
          <Z_SVGS.QrPlain height={10} width={10} />
        </View>
      }
      text={Strings.QR}
      outerStyle={styles.width35}
      style={styles.buttonContainer}
      textStyle={styles.buttonText}
      onPress={onCollectPayment}
    />
  );
};

const styles = StyleSheet.create({
  width35: {
    width: wp(22),
  },
  buttonContainer: {
    paddingVertical: hp(1),
    borderRadius: 4,
  },
  buttonText: {
    ...fontConfig.default.medium,
    color: colors.manatee.color,
    fontSize: 12,
    textAlign: 'center',
  },
});

export default GenerateQrButton;
