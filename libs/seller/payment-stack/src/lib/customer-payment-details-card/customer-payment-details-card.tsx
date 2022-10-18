import { Strings } from '@zonofi/seller-utilities';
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

/* eslint-disable-next-line */
export interface CustomerPaymentDetailsCardProps {}

export const CustomerPaymentDetailsCard: React.FC<
  CustomerPaymentDetailsCardProps
> = () => {
  return (
    <>
      <AmountDetailsItem amount={'25,345'} dateTime={moment().toString()} />
      <View style={styles.outstandingContainer}>
        <PaymentDetailsItem
          heading={Strings.CUSTOMER_NAME}
          value={'Sri Karilali Amman Agency'}
        />
        <Divider style={styles.divider} />
        <PaymentDetailsItem
          heading={Strings.MODE_OF_PAYMENT}
          value={'Online • UPI'}
        />
        <Divider style={styles.divider} />
        <PaymentDetailsItem
          heading={Strings.TRANSACTION_ID}
          value={'12345678907865478'}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  outstandingContainer: {
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'space-between',
    marginVertical: hp(5),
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
