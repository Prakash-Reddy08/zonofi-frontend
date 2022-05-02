import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  ZCard,
} from '@zonofi/design-system';
import {
  currencyFormat,
  formatDate,
  formatTime,
  Strings,
} from '@zonofi/helpers';
import {
  BankAccount,
  getCustomerInvite,
  store,
  useLazyDownloadReceiptQuery,
  useLazyGetBankAccountsQuery,
  useLazyGetPaymentQuery,
} from '@zonofi/store';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

/* eslint-disable-next-line */
export interface ReceiptProps {
  paymentId?: string;
}

export const Receipt: React.FC<ReceiptProps> = ({ paymentId }) => {
  const customerInviteData = getCustomerInvite(store.getState());
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();
  const [getBankAccount, getBankAccountResponse] =
    useLazyGetBankAccountsQuery();
  const [downloadReceipt, downloadReceiptResponse] =
    useLazyDownloadReceiptQuery();

  const [bankDetails, setBankDetails] = useState<BankAccount>();

  useEffect(() => {
    console.log(downloadReceiptResponse);
  }, [downloadReceiptResponse]);

  useEffect(() => {
    if (paymentId) {
      getPayment(paymentId);
    }
  }, [paymentId]);

  useEffect(() => {
    if (customerInviteData && customerInviteData?.buyer) {
      getBankAccount({
        id: customerInviteData?.buyer?.workspaceId,
        isUsedForCashBack: true,
      });
    }
  }, [customerInviteData]);

  useEffect(() => {
    if (
      getBankAccountResponse.isSuccess &&
      getBankAccountResponse.data &&
      getBankAccountResponse.data?.statusCode == 200 &&
      getBankAccountResponse.data?.bankAccounts?.length > 0
    ) {
      //considering buyer can have only one account
      setBankDetails(getBankAccountResponse?.data?.bankAccounts[0]);
    }
  }, [getBankAccountResponse]);

  console.log(getPaymentResponse);

  return (
    <View style={styles.container}>
      <View style={styles.receiptContainer}>
        <View style={styles.infoContainer}>
          <Text style={[styles.recieverInfo, styles.toColor]}>
            {Strings.TO}
          </Text>
          <Text style={[styles.recieverInfo, styles.nameColor]}>
            SURESH VERMA
          </Text>
          <Text style={[styles.recieverInfo, styles.upiColor]}>
            sureshkumar223456@oksb
          </Text>
          <Text style={styles.statusText}>
            <Icon
              size={13}
              color={colors.zonoGreen.color}
              name="check-circle"
            />
            {Strings.PAID.toLocaleUpperCase()}
          </Text>
          <Text style={styles.amtStyle}>
            {currencyFormat.format(getPaymentResponse.data?.amountPaid!)}
          </Text>
          <Text style={styles.dateStyle}>
            {getPaymentResponse.data?.createdDate &&
              `${formatDate(
                getPaymentResponse.data?.createdDate.toString()
              )} at ${formatTime(
                getPaymentResponse.data?.createdDate.toString()
              )}`}
          </Text>
        </View>
        <ZCard style={styles.detailsContainer}>
          <Text style={styles.cardHeading}>
            {`${Strings.FROM}: ${bankDetails?.accountHolderName}`}
          </Text>
          <Text style={styles.cardInfo}>{`${
            bankDetails?.bankName
          } - ${bankDetails?.accountNumber.slice(-4)}`}</Text>
          <View style={styles.HDivider} />
          <Text
            style={styles.cardHeading}
          >{`${Strings.TO}: Suresh Verma`}</Text>
          <Text style={styles.cardInfo}>sureshkumar223456@oksb</Text>
          <View style={styles.HDivider} />
          <Text style={styles.cardHeading}>{Strings.TRANSACTION_ID}</Text>
          <View style={styles.transactionDetails}>
            <Text style={styles.cardInfo}>
              {getPaymentResponse.data?.paymentTransaction.paymentRefCode}
            </Text>
            <Text style={styles.copyStyle}>
              {Strings.COPY.toLocaleUpperCase()}
            </Text>
          </View>
        </ZCard>
      </View>
      <View>
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={'Download Receipt'}
          onPress={() => downloadReceipt(paymentId ? paymentId : '')}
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
