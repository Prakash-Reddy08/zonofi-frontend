import { colors, fontConfig, Tag, Z_SVGS } from '@zonofi/seller-design-system';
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
  PaymentModeVariants,
  PaymentStatus,
  StatusVariants,
} from '@zonofi/seller-utilities';
import {
  ShimmerRefObject,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/shared';
import { ShimmerText, ShimmerView } from '@zonofi/shared';
import CustomerPaymentItemData from '../customer-payment-item-data/customer-payment-item-data';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface CustomerPaymentItemProps {
  id: string;
  name: string;
  amount: number;
  paymentId: string;
  date: string;
  invoiceCount: number;
  paymentType: string;
  isLoading?: boolean;
  paymentMode: string;
  navigate: (id: string) => void;
  invoiceId: string;
  status: string;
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
  name,
  paymentMode,
  invoiceId,
  status,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const viewRef = React.useRef<ShimmerRefObject>(null);
  const viewRef1 = React.useRef<ShimmerRefObject>(null);
  console.warn(isLoading, 'isLoading');
  React.useEffect(() => {
    // setTimeout(() => {
    if (!isLoading) {
      ref1.current?.show();
      ref2.current?.show();
      ref3.current?.show();
      viewRef.current?.show();
      viewRef1.current?.show();
    } else {
      ref1.current?.hide();
      ref2.current?.hide();
      ref3.current?.hide();
      viewRef.current?.hide();
      viewRef1.current?.hide();
    }
    // }, 1200);
  }, [isLoading]);

  const count = `${Strings.INVOICES} (${invoiceCount})`;
  const paymentDetails = [
    { heading: Strings.DATE, value: getFormattedDate(date) },
    { heading: count, value: invoiceId },
  ];

  const getStatusStyle = (paymentStatus: string) => {
    switch (paymentStatus) {
      case PaymentStatus.PENDING:
        return (
          <ShimmerView ref={viewRef} shimmerStyle={styles.shimmer20}>
            <Tag
              variant={StatusVariants.NEUTRAL}
              text={'Pending'}
              padding={12}
            />
          </ShimmerView>
        );

      case PaymentStatus.UNSUCCESSFUL:
        return (
          <ShimmerView ref={viewRef} shimmerStyle={styles.shimmer20}>
            <Tag variant={StatusVariants.ERROR} text={'Unsuccessful'} />
          </ShimmerView>
        );
      case PaymentStatus.CANCELLED:
        return (
          <ShimmerView ref={viewRef} shimmerStyle={styles.shimmer20}>
            <Tag variant={StatusVariants.ERROR} text={'Cancelled'} />
          </ShimmerView>
        );
      case PaymentStatus.SETTLED:
        return (
          <ShimmerView ref={viewRef} shimmerStyle={styles.shimmer20}>
            <Tag variant={StatusVariants.WAITING} text={'Settled'} />
          </ShimmerView>
        );
      case PaymentStatus.SETTLMENT_INITIATED:
        return (
          <ShimmerView ref={viewRef} shimmerStyle={styles.shimmer20}>
            <Tag
              variant={StatusVariants.WARNING}
              text={'Settlement Initiated'}
            />
          </ShimmerView>
        );
      default:
        return null;
    }
  };
  const getPaymentMode = (paymentMode: string) => {
    switch (paymentMode) {
      case PaymentModeVariants.CASH:
        return (
          <Tag variant={StatusVariants.WAITING} text={'CASH'} padding={15} />
        );
      case PaymentModeVariants.CHEQUE:
        return (
          <Tag variant={StatusVariants.SUCCESS} text={'CHEQUE'} padding={15} />
        );
      case PaymentModeVariants.UPI:
        return <Z_SVGS.Upi />;
      default:
        return (
          <Tag variant={StatusVariants.NEUTRAL} text={'OTHER'} padding={15} />
        );
    }
  };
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
            text={_.startCase(_.camelCase(name))}
            textStyle={styles.regularText}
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
          {getStatusStyle(status)}
        </View>
      </View>
      <Divider style={styles.divider} />
      <View style={styles.rowContainer}>
        {paymentDetails.map((item, key) => {
          return (
            <CustomerPaymentItemData
              key={key}
              heading={item.heading}
              value={item.value}
              isLoading={isLoading}
            />
          );
        })}
        <ShimmerView
          style={styles.paymentMode}
          ref={viewRef1}
          shimmerStyle={[styles.shimmer20, { height: hp(3) }]}
        >
          {getPaymentMode(paymentMode)}
        </ShimmerView>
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
    fontSize: 12,
    color: colors.metallicSilver.primaryShade,
    // lineHeight: hp(2.25),
  },
  boldText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.mayaBlue.color,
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
  regularText: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 14,
  },
  paymentMode: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomerPaymentItem;
