import {
  PaymentMode,
  useAppSelector,
  useGetTransactionDetails,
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
  getCustomerInvoiceItemData,
  getPaymentRequestId,
} from '@zonofi/seller-rtk-store';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface CustomerPaymentDetailsCardProps {
 
}

export const CustomerPaymentDetailsCard: React.FC<
  CustomerPaymentDetailsCardProps
> = () => {
  const customerInfo = useAppSelector(getCustomerInvoiceItemData)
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

  const paymentRequestId = useAppSelector(getPaymentRequestId);
  console.log(paymentRequestId, 'paymentRequestId')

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
  const totalAmount = useAppSelector(getAmountPaid);

  console.log(paymentBuyerDetails, 'paymentBuyerDetails')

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
          value={paymentBuyerDetails?.paymentId}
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
