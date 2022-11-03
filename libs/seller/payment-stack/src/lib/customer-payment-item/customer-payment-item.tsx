import { colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  getFormattedAmount,
  getFormattedDate,
  StatusVariants,
} from '@zonofi/seller-utilities';
import {
  ShimmerRefObject,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import {
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import CustomerPaymentItemData from '../customer-payment-item-data/customer-payment-item-data';

/* eslint-disable-next-line */
export interface CustomerPaymentItemProps {
  id: string;
  amount: number;
  paymentId: string;
  date: string;
  invoiceCount: number;
  paymentType: string;
  isLoading: boolean;
  navigate: (id: string) => void;
}

export const CustomerPaymentItem: React.FC<CustomerPaymentItemProps> = ({
  id,
  amount,
  paymentId,
  date,
  invoiceCount,
  paymentType,
  isLoading = false,
  navigate,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const ref4 = React.useRef<ShimmerTextRefObject>(null);
  const ref5 = React.useRef<ShimmerTextRefObject>(null);

  const viewRef = React.useRef<ShimmerRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        ref1.current?.show();
        ref2.current?.show();
        ref3.current?.show();
        ref4.current?.show();
        ref5.current?.show();
        viewRef.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
        ref3.current?.hide();
        ref4.current?.hide();
        ref5.current?.hide();
        viewRef.current?.hide();
      }
    }, 1200);
  }, [isLoading]);

  const count = `${invoiceCount} ${Strings.INVOICES}`;
  const paymentDetails = [
    { heading: Strings.DATE, value: getFormattedDate(date) },
    { heading: Strings.NO_OF_INVOICES, value: count },
    {
      heading: Strings.PAYMENT_TYPE,
      value: paymentType === 'OFLN' ? Strings.OFFLINE : Strings.ONLINE,
    },
  ];
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        navigate(id);
      }}
    >
      <View style={styles.rowContainer}>
        <View style={styles.center}>
          <ShimmerText
            ref={ref1}
            text={Strings.PAYMENT_ID.toLocaleUpperCase()}
            textStyle={styles.mediumText}
            shimmerStyle={styles.shimmer40}
          />
          <ShimmerText
            ref={ref2}
            text={paymentId}
            textStyle={styles.mediumValue}
            shimmerStyle={styles.shimmer20}
          />
        </View>
        <View style={styles.center}>
          <ShimmerText
            ref={ref3}
            text={getFormattedAmount(amount)}
            textStyle={styles.boldText}
            shimmerStyle={styles.shimmer20}
          />
          <ShimmerView ref={viewRef} shimmerStyle={styles.shimmer20}>
            <Tag variant={StatusVariants.SUCCESS} text={'Successful'} />
          </ShimmerView>
        </View>
      </View>
      <Divider style={styles.divider} />
      <View style={styles.rowContainer}>
        {paymentDetails.map((item) => {
          return (
            <CustomerPaymentItemData
              heading={item.heading}
              value={item.value}
              isLoading={isLoading}
            />
          );
        })}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    marginVertical: hp(0.5),
    paddingBottom: hp(1),
    paddingTop: hp(0.5),
    borderRadius: 6,
    marginHorizontal: wp(2),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
  },
  mediumValue: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
    lineHeight: hp(2.25),
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
    textAlign: 'right',
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginBottom: hp(1.5),
    marginTop: hp(2),
  },
  center: { justifyContent: 'center' },
  shimmer40: {
    width: wp(40),
    marginVertical: hp(0.5),
  },
  shimmer20: {
    width: wp(20),
    marginVertical: hp(0.5),
  },
  mediumText: {
    ...fontConfig.default.medium,
    color: colors.metallicSilver.primaryShade,
    fontSize: 10,
  },
});

export default CustomerPaymentItem;
