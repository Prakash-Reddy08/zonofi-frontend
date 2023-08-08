import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  ZCard,
} from '@zonofi/zono-money-design-system';

import {
  formatTime,
  Strings,
  PaymentMode,
  formatDate,
  ErrorVariants,
  isWeb,
} from '@zonofi/zono-money-helpers';

import {
  getCustomerInvite,
  GetPaymentResponse,
  showToast,
  store,
  useLazyGetBankAccountsQuery,
  useLazyGetGuestPaymentQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/zono-money-store';
import React, { useEffect, useState } from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { useDispatch } from 'react-redux';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface ReceiptProps {
  paymentId: string;
  downloadReciept: (paymentId: string) => void;
}

export const Receipt: React.FC<ReceiptProps> = ({
  paymentId,
  downloadReciept,
}) => {
  const [getPayment, getPaymentResponse] = useLazyGetGuestPaymentQuery();
  const [getSellerWorkSpaceData, sellerWorkSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const [getBuyerWorkSpaceData, buyerWorkSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  const customerInviteData = getCustomerInvite(store.getState());
  const dispatch = useDispatch();
  const [getSellerBankAccount, sellerBankAccountResponse] =
    useLazyGetBankAccountsQuery();

  const [paymentDetails, setPaymentDetails] = useState<GetPaymentResponse>();

  useEffect(() => {
    if (customerInviteData.seller?.workspaceId) {
      getSellerWorkSpaceData(customerInviteData.seller.workspaceId);
      getSellerBankAccount({
        id: customerInviteData?.seller?.workspaceId,
        isUsedForCashBack: false,
      });
    }
  }, [customerInviteData]);

  useEffect(() => {
    if (customerInviteData.buyer?.workspaceId) {
      getBuyerWorkSpaceData(customerInviteData.buyer.workspaceId);
    }
  }, [customerInviteData]);

  useEffect(() => {
    if (paymentId) {
      getPayment(paymentId);
    }
  }, [paymentId]);

  useEffect(() => {
    if (getPaymentResponse?.isSuccess && getPaymentResponse?.data) {
      setPaymentDetails(getPaymentResponse?.data);
    }
  }, [getPaymentResponse]);

  const getPaymentDetails = () => {
    const paymentMode = paymentDetails?.paymentMode;
    let paymentDetailsResponse = '';
    switch (paymentMode?.toLocaleLowerCase()) {
      case PaymentMode.credit_card:
        const cardDetails =
          paymentDetails?.paymentResponse.data?.payment?.payment_method.card;
        paymentDetailsResponse = `Card - ${cardDetails?.card_network}, ${cardDetails?.card_number}`;
        break;
      case PaymentMode.net_banking:
        const netbankDetails =
          paymentDetails?.paymentResponse.data?.payment?.payment_method
            .netbanking;
        paymentDetailsResponse = `Net banking - ${netbankDetails?.netbanking_bank_name} (Code - ${netbankDetails?.netbanking_bank_code})`;
        break;
      case PaymentMode.upi:
        const upiDetails =
          paymentDetails?.paymentResponse.data?.payment?.payment_method.upi;
        //@ts-ignore
        paymentDetailsResponse = `UPI - ${
          upiDetails?.upi_id || paymentDetails?.paymentResponse?.remitterVpa
        }`;
        break;
      default:
        const walletDetails =
          paymentDetails?.paymentResponse.data?.payment?.payment_method.wallet;
        paymentDetailsResponse = walletDetails
          ? `Wallet - ${walletDetails?.wallet_name}`
          : '';
        break;
    }
    return paymentDetailsResponse;
  };

  const handlePaymentIDCopy = () => {
    isWeb()
      ? navigator.clipboard.writeText(
          paymentDetails?.paymentTransaction?.paymentRefCode
            ? paymentDetails?.paymentTransaction?.paymentRefCode
            : ''
        )
      : Clipboard.setString(
          paymentDetails?.paymentTransaction?.paymentRefCode
            ? paymentDetails?.paymentTransaction?.paymentRefCode
            : ''
        );

    dispatch(
      showToast({
        message: Strings.PAYMENT_ID_COPIED_TEXT,
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: Strings.COPIED,
      })
    );
  };

  const handleTransIDCopy = () => {
    isWeb()
      ? navigator.clipboard.writeText(
          paymentDetails?.paymentTransaction?.bankReference
            ? paymentDetails?.paymentTransaction?.bankReference
            : ''
        )
      : Clipboard.setString(
          paymentDetails?.paymentTransaction?.bankReference
            ? paymentDetails?.paymentTransaction?.bankReference
            : ''
        );

    dispatch(
      showToast({
        message: Strings.TRANSACTION_ID_COPIED_TEXT,
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: Strings.COPIED,
      })
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.receiptContainer}>
        <View style={styles.infoContainer}>
          <Text style={[styles.recieverInfo, styles.toColor]}>
            {Strings.TO}
          </Text>
          <Text style={[styles.recieverInfo, styles.nameColor]}>
            {sellerWorkSpaceDetails?.data &&
              (sellerWorkSpaceDetails?.data?.businessDetails?.companyName ||
                sellerWorkSpaceDetails?.data?.spaceName)}
          </Text>
          <Text style={[styles.recieverInfo, styles.upiColor]}>
            {sellerBankAccountResponse?.data &&
              sellerBankAccountResponse?.data?.bankAccounts[0] &&
              `A/C ${sellerBankAccountResponse?.data?.bankAccounts[0].accountNumber}`}
          </Text>
          <Text style={[styles.recieverInfo, styles.upiColor]}>
            {sellerBankAccountResponse?.data &&
              sellerBankAccountResponse?.data?.bankAccounts[0] &&
              `(MICR - ${sellerBankAccountResponse?.data?.bankAccounts[0]?.micr})`}
          </Text>
          <Text style={styles.statusText}>
            <Icon
              size={13}
              type="material-community"
              color={colors.zonoGreen.color}
              name="check-circle"
            />
            {Strings.PAID.toLocaleUpperCase()}
          </Text>
          <Text style={styles.amtStyle}>
            {Strings.RUPEE_SIGN}
            {paymentDetails?.amountPaid}
          </Text>
          <Text style={styles.dateStyle}>
            {paymentDetails?.updatedDate &&
              `${formatDate(paymentDetails?.updatedDate)} at ${formatTime(
                paymentDetails?.updatedDate
              )}`}
          </Text>
        </View>
        <ZCard style={styles.detailsContainer}>
          <Text style={styles.cardHeading}>
            {`${Strings.FROM}: ${
              ((buyerWorkSpaceDetails?.data &&
                buyerWorkSpaceDetails.data?.businessDetails?.companyName) ||
              buyerWorkSpaceDetails.data?.spaceName) || customerInviteData?.buyer?.name
            }`}
          </Text>
          <Text style={styles.cardInfo}>{getPaymentDetails()}</Text>
          <View style={styles.HDivider} />
          <Text style={styles.cardHeading}>
            {`${Strings.TO}: ${
              sellerWorkSpaceDetails?.data &&
              (sellerWorkSpaceDetails?.data?.businessDetails?.companyName ||
                sellerWorkSpaceDetails?.data?.spaceName)
            }`}
          </Text>
          <Text style={styles.cardInfo}>
            {sellerBankAccountResponse?.data &&
              sellerBankAccountResponse?.data?.bankAccounts[0] &&
              `A/C ${sellerBankAccountResponse?.data?.bankAccounts[0].accountNumber} (MICR - ${sellerBankAccountResponse?.data?.bankAccounts[0]?.micr})`}
          </Text>
          <View style={styles.HDivider} />
          <Text style={styles.cardHeading}>{Strings.PAYMENT_ID}</Text>
          <View style={styles.transactionDetails}>
            <Text style={styles.cardInfo}>
              {paymentDetails?.paymentTransaction?.paymentRefCode}
            </Text>
            <TouchableOpacity onPress={() => handlePaymentIDCopy()}>
              <Text style={styles.copyStyle}>
                {Strings.COPY.toLocaleUpperCase()}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.HDivider} />
          <Text style={styles.cardHeading}>{Strings.TRANSACTION_ID}</Text>
          <View style={styles.transactionDetails}>
            <Text style={styles.cardInfo}>
              {paymentDetails?.paymentTransaction?.bankReference}
            </Text>
            <TouchableOpacity onPress={() => handleTransIDCopy()}>
              <Text style={styles.copyStyle}>
                {Strings.COPY.toLocaleUpperCase()}
              </Text>
            </TouchableOpacity>
          </View>
        </ZCard>
      </View>
      <View>
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={Strings.DOWNLOAD_RECEIPT}
          onPress={() =>
            paymentDetails?.paymentTransaction &&
            downloadReciept(paymentDetails?.paymentTransaction?.id)
          }
          gradientColors={[
            colors.teritiaryButtonBackgroundColor.firstcolor,
            colors.teritiaryButtonBackgroundColor.secondcolor,
          ]}
        />
      </View>
    </View>
  );
};

export default Receipt;

const styles = StyleSheet.create({
  container: { height: hp(90), justifyContent: 'space-between', width: wp(90) },
  receiptContainer: { marginTop: hp(10) },
  infoContainer: { alignItems: 'center' },
  detailsContainer: {
    backgroundColor: colors.cardBackgrounds.grey,
    borderRadius: 10,
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    height: 1,
    marginVertical: hp(1.5),
  },
  transactionDetails: { flexDirection: 'row', justifyContent: 'space-between' },
  recieverInfo: {
    fontSize: 16,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  statusText: {
    fontSize: 13,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.labelColor.grey,
    letterSpacing: 2,
    paddingTop: hp(2),
    paddingBottom: hp(1),
  },
  amtStyle: {
    fontSize: 45,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
  },
  dateStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingTop: hp(1),
    paddingBottom: hp(2),
  },
  toColor: {
    color: colors.labelColor.grey,
  },
  nameColor: {
    color: colors.zonoWhite.color,
  },
  upiColor: {
    color: colors.zonoGreen.color,
  },
  cardHeading: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
  },
  cardInfo: {
    fontSize: 16,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontWeight: fontConfig.default.circularStdMedium.fontWeight,
    color: colors.zonoWhite.color,
  },
  copyStyle: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoGreen.color,
    letterSpacing: 1.2,
  },
});
