import {
  PaymentMode,
  useGetTransactionDetails,
  useSellerAppSelector,
} from '@zonofi/seller-utilities';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Divider } from 'react-native-paper';
import AmountDetailsItem from '../amount-details-item/amount-details-item';
import moment from 'moment';
import PaymentDetailsItem from '../payment-details-item/payment-details-item';
import {
  getAmountPaid,
  getOfflinePaymentDetails,
  getSelectedCustomerInfo,
  sellerStore,
} from '@zonofi/seller-rtk-store';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface CustomerPaymentDetailsCardProps {
  paymentRequestId: string;
}

export const CustomerPaymentDetailsCard: React.FC<
  CustomerPaymentDetailsCardProps
> = ({ paymentRequestId }) => {
  const customerInfo = getSelectedCustomerInfo(sellerStore.getState());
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

  // React.useEffect(() => {
  //   if (paymentRequestId) {
  //     getTransactionDetailsAPI(paymentRequestId);
  //   }
  // }, [paymentRequestId]);

  React.useEffect(() => {
    if ('fdf21c32-4fc6-40f5-ac04-96760a404d13') {
      getTransactionDetailsAPI('fdf21c32-4fc6-40f5-ac04-96760a404d13');
    }
  }, ['fdf21c32-4fc6-40f5-ac04-96760a404d13']);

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
  const offlinePaymentDetails = getOfflinePaymentDetails(
    sellerStore.getState()
  );
  console.warn(paymentBuyerDetails, 'paymentBuyerDetails');
  const totalAmount = useSellerAppSelector(getAmountPaid);

  return (
    <>
      <AmountDetailsItem
        amount={totalAmount}
        dateTime={moment(paymentBuyerDetails?.paymentDate).toString()}
      />
      <View style={styles.outstandingContainer}>
        <PaymentDetailsItem
          heading={Strings.CUSTOMER_NAME}
          value={paymentBuyerDetails?.customerName}
        />
        <Divider style={styles.divider} />
        <PaymentDetailsItem
          heading={Strings.MODE_OF_PAYMENT}
          value={paymentBuyerDetails?.paymentMode}
        />
        <Divider style={styles.divider} />
        <PaymentDetailsItem
          heading={Strings.CUSTOMER_TRANSACTION_ID}
          value={paymentBuyerDetails?.transactionId}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  outstandingContainer: {
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'space-between',
    marginVertical: hp(4),
    paddingVertical: hp(3),
    paddingHorizontal: wp(5),
    borderRadius: 10,
  },
  divider: {
    backgroundColor: colors.arsenic.primary,
    height: hp(0.2),
    marginVertical: hp(2),
  },
});

export default CustomerPaymentDetailsCard;
