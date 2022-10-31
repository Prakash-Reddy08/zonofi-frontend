import { Button, fontConfig } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import {
  areNil,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import {
  getFormattedAmount,
  getFormattedDate,
  getFormattedString,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { Divider } from 'react-native-paper';
import {
  getCustomerInvoiceItemData,
  getWorkspace,
  updateAmountToPay,
  useGetCustomerInvoicesMutation,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';
import { shareMessage } from '@zonofi/shared';
import { useDispatch } from 'react-redux';
import { ShimmerText } from '@zonofi/field-collection-design-system';

/* eslint-disable-next-line */
export interface PaymentDetailsCardItemProps {
  heading1: string;
  value1: string;
  heading2: string;
  value2: string;
  isLoading?: boolean;
}

export const PaymentDetailsCardItem: React.FC<PaymentDetailsCardItemProps> = ({
  heading1,
  value1,
  heading2,
  value2,
  isLoading = false,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        ref1.current?.show();
        ref2.current?.show();
        ref3.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
        ref3.current?.hide();
      }
    }, 800);
  }, [isLoading]);

  return (
    <View style={styles.invoiceInfoContainer}>
      <View style={styles.heading1}>
        <Text style={styles.mediumText12}>{heading1.toLocaleUpperCase()}</Text>
        <ShimmerText
          ref={ref1}
          text={value1}
          textStyle={styles.boldText18}
          shimmerStyle={styles.shimmer15}
        />
      </View>
      <View style={styles.heading2}>
        <Text style={styles.mediumText12}>{heading2.toLocaleUpperCase()}</Text>
        <ShimmerText
          ref={ref2}
          text={value2}
          textStyle={styles.boldText18}
          shimmerStyle={styles.shimmer30}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heading1: { width: wp(50) },
  heading2: { width: wp(40), alignItems: 'flex-start' },
  regularText18: {
    ...fontConfig.default.medium,
    fontSize: 18,
    color: colors.white.color,
    paddingLeft: 20,
    paddingBottom: 10,
    paddingTop: 5,
  },
  mediumText12: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.metallicSilver.primaryShade,
    letterSpacing: 1.2,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginHorizontal: 12,
  },
  invoiceInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 18,
    marginHorizontal: 20,
  },
  boldText18: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shimmer15: {
    width: wp(15),
    // marginVertical: hp(3),
    marginHorizontal: wp(2),
  },
  shimmer30: {
    width: wp(30),
    // marginVertical: hp(3),
    marginHorizontal: wp(3.5),
  },
});
