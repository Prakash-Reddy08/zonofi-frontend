import { SVGS, fontConfig, SvgAsset } from '@zonofi/design-system';
import {
  colors,
  RoundedGradientIcon,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  currencyFormat,
  PaymentMode,
  ShimmerTextRefObject,
  Strings,
  useGetTransactionDetails,
} from '@zonofi/helpers';
import {
  getOfflinePaymentDetails,
  getSelectedCustomerInfo,
  getUnpaidInvoiceItemArray,
  store,
} from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import UserAccountDetails from '../user-account-details/user-account-details';

/* eslint-disable-next-line */
export interface TransactionDetailsCardProps {
  paymentRequestId: string;
}

// eslint-disable-next-line no-empty-pattern
export const TransactionDetailsCard: React.FC<TransactionDetailsCardProps> = ({
  paymentRequestId,
}) => {
  const customerInfo = getSelectedCustomerInfo(store.getState());
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const {
    isPaymentLoading,
    isSellerLoading,
    getSellerDataAPI,
    getPaymentDetails,
    getSellerBankAccount,
    getTransactionDetailsAPI,
  } = useGetTransactionDetails(() => {});

  React.useEffect(() => {
    if (customerInfo) {
      getSellerDataAPI(customerInfo);
    }
  }, [customerInfo]);

  React.useEffect(() => {
    if (paymentRequestId) {
      getTransactionDetailsAPI(paymentRequestId);
    }
  }, [paymentRequestId]);

  React.useEffect(() => {
    if (isPaymentLoading) {
      ref1.current?.hide();
      ref2.current?.hide();
    } else {
      ref1.current?.show();
      ref2.current?.show();
    }
  }, [isPaymentLoading]);

  const sellerData = getSellerBankAccount();
  const paymentBuyerDetails = getPaymentDetails();
  const offlinePaymentDetails = getOfflinePaymentDetails(store.getState());
  const clearedInvoices = getUnpaidInvoiceItemArray(store.getState());
  const totalAmount = !_.isEmpty(clearedInvoices)
    ? clearedInvoices.map((val) => val.invoiceAmount).reduce((p, c) => p + c)
    : 0;
  return (
    <>
      <View style={styles.center}>
        {/* <SvgAsset
          SVGComponent={SVGS.CircularTick}
          style={{ marginLeft: -8 }}
          height={150}
          width={180}
        />
        <Text style={styles.boldText42}>
          {currencyFormat.format(totalAmount)}
        </Text> */}
        <Text style={styles.lightText}>
          {paymentBuyerDetails.paymentMode === PaymentMode.upi
            ? moment(paymentBuyerDetails?.paymentDate).format(
                'MMMM DD, YYYY [at] hh:mm A'
              )
            : moment(offlinePaymentDetails?.paymentDate).format(
                'MMMM DD, YYYY [at] hh:mm A'
              )}
        </Text>
      </View>
      <View style={styles.container}>
        {paymentBuyerDetails &&
          (paymentBuyerDetails.paymentMode === PaymentMode.upi ? (
            <UserAccountDetails
              source={'from'}
              type={'upi'}
              name={
                paymentBuyerDetails?.customerName || customerInfo?.companyName
              }
              upi={{
                id:
                  paymentBuyerDetails.paymentMode === PaymentMode.upi
                    ? paymentBuyerDetails.upi ?? ''
                    : '',
                logo: SVGS.GooglePay,
              }}
              loading={isPaymentLoading}
            />
          ) : (
            <UserAccountDetails
              source={'from'}
              type={'manual'}
              name={
                paymentBuyerDetails.paymentMode === PaymentMode.none
                  ? paymentBuyerDetails.customerName ||
                    customerInfo?.companyName
                  : ''
              }
              loading={isPaymentLoading}
            />
          ))}
        <Divider style={styles.divider} />
        <UserAccountDetails
          source="to"
          type="bank"
          name={sellerData.sellerName ?? ''}
          account={{
            number: sellerData.bankAccountNumber ?? '',
            micr: sellerData.bankMICR ?? '',
            logo: SVGS.SbiLogo,
          }}
          loading={isSellerLoading}
        />
        <Divider style={styles.divider} />
        <View style={styles.row}>
          <View style={styles.image}>
            <RoundedGradientIcon
              iconDetails={{
                iconName: 'coins',
                iconType: 'font-awesome5',
                iconColor: colors.white.color,
                iconSize: 15,
              }}
              colors={Object.values(colors.mintTealBlueLinearGradient)}
            />
          </View>
          <View style={styles.marginL10}>
            {paymentBuyerDetails &&
            paymentBuyerDetails.paymentMode === PaymentMode.upi ? (
              <>
                {!_.isNil(paymentBuyerDetails.transactionId) && (
                  <ShimmerText
                    text={`${Strings.TRANSACTION_ID}: ${paymentBuyerDetails?.transactionId}`}
                    textStyle={styles.boldText}
                    ref={ref1}
                    shimmerStyle={{ marginVertical: wp(0.5) }}
                  />
                )}
                {!_.isNil(paymentBuyerDetails.paymentId) && (
                  <ShimmerText
                    text={`${Strings.PAYMENT_ID}: ${paymentBuyerDetails?.paymentId}`}
                    textStyle={styles.boldText}
                    ref={ref2}
                    shimmerStyle={{ marginVertical: wp(0.5) }}
                  />
                )}
              </>
            ) : (
              !_.isNil(offlinePaymentDetails?.paymentId) && (
                <ShimmerText
                  text={`${Strings.PAYMENT_ID}: ${offlinePaymentDetails?.paymentId}`}
                  textStyle={styles.boldText}
                  ref={ref2}
                  shimmerStyle={{ marginVertical: wp(0.5) }}
                />
              )
            )}
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    borderRadius: 10,
    paddingHorizontal: wp(2),
    paddingVertical: hp(1),
    marginTop: hp(3),
    marginBottom: hp(3),
  },
  row: { flexDirection: 'row', padding: hp(2) },
  image: {
    justifyContent: 'center',
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: hp(3),
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  center: {
    alignItems: 'center',
  },
  divider: {
    backgroundColor: colors.onyx.color,
    height: 1,
  },
  marginL10: { marginLeft: wp(5) },
  boldText42: {
    ...fontConfig.default.circularStdBold,
    fontSize: 42,
    color: colors.white.color,
  },
});

export default TransactionDetailsCard;
